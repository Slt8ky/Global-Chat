'use client';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle
} from '@/components/ui/alert-dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    ContextMenu,
    ContextMenuContent,
    ContextMenuGroup,
    ContextMenuItem,
    ContextMenuSeparator,
    ContextMenuTrigger
} from '@/components/ui/context-menu';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useUser } from '@/context/UserProvider';
import { FriendData, MessageData, ToastNotification, UserData } from '@/lib/types';
import { cn, extractUserMetaData } from '@/lib/utils';
import { createClient } from '@/utils/supabase/client';
import axios from 'axios';
import { Check, CopyIcon, User, Users, UserX, X } from 'lucide-react';
import { redirect } from 'next/navigation';
import { useCallback, useEffect, useState } from 'react';
import { JSX } from 'react/jsx-runtime';
import { toast } from 'sonner';
import { Button } from '../ui/button';
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '../ui/empty';
import { AddFriend } from './AddFriend';
import { ChatRoom } from './ChatRoom';

type TabsProps = {
    name: string,
    value: string,
    count?: number,
    content: JSX.Element
}[]

const controller = new AbortController();

export function HomeTabs({ user }: { user: UserData; }) {
    const handleLogout = async () => {
        await createClient().auth.signOut();
        setUser(null);
        redirect('/login');
    }

    const deleteNotification = async (from: UserData) => {
        await axios.delete('api/notifications', {
            signal: controller.signal,
            params: {
                from: from.id,
                to: user.id
            }
        });

        setNotifications(prev => prev.filter(notification => notification.from.id === from.id && notification.to.email === user.email))
    }

    const handleDeny = async (from: UserData) => {
        await deleteNotification(from);

        toast.error(`Denied a friend request from ${from.email}`, {
            style: {
                '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
                '--normal-text': 'var(--destructive)',
                '--normal-border': 'var(--destructive)'
            } as React.CSSProperties,
            position: 'bottom-center'
        });
    }

    const handleRemoveFriend = async (to: UserData) => {
        await axios.delete('/api/friends', {
            params: {
                from: user.id,
                to: to.id
            }
        });

        if (currentTarget && currentTarget.id === to.id) setCurrentTarget(null);
        setFriends(prev => prev.filter(friend => friend.to.id !== to.id));

        toast.error(`${to.email} no longer frien with you now`, {
            style: {
                '--normal-bg': 'color-mix(in oklab, var(--destructive) 10%, var(--background))',
                '--normal-text': 'var(--destructive)',
                '--normal-border': 'var(--destructive)'
            } as React.CSSProperties,
            position: 'bottom-center'
        });
    }

    const [friends, setFriends] = useState<FriendData[]>([]);
    const [notifications, setNotifications] = useState<ToastNotification[]>([]);
    const [currentTarget, setCurrentTarget] = useState<UserData | null>(null);
    const [currentTab, setCurrentTab] = useState<string>('friend');
    const [messages, setMessages] = useState<MessageData[]>([]);
    const [openContextMenu, setOpenContextMenu] = useState(false);

    const { setUser } = useUser();

    const fetchFriends = useCallback(() => {
        (async () => {
            const { data: friendRows } = await axios.get(`/api/friends/${user.id}`, { signal: controller.signal });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const friends = friendRows.map((row: any) => ({
                ...row,
                from: {
                    id: row.from.id,
                    ...extractUserMetaData(row.from.raw_user_meta_data)
                },
                to: {
                    id: row.to.id,
                    ...extractUserMetaData(row.to.raw_user_meta_data)
                },
            }))

            setFriends(friends);
        })();
    }, [user.id])

    const handleAccept = async (from: UserData) => {
        await axios.post('/api/friends', {
            from: from.id,
            to: user.id
        }, {
            signal: controller.signal
        });

        const payload: ToastNotification = {
            from: user,
            to: {
                email: from.email
            },
            subject: `${from.email} accepted your friend request`
        };

        await createClient().channel('friend').send({
            type: 'broadcast',
            event: from.id,
            payload
        });

        await deleteNotification(from);

        fetchFriends();
    };

    const tabs: TabsProps = [
        {
            name: 'Friend',
            value: 'friend',
            count: friends.length,
            content: (
                <div className='flex gap-4 w-full h-full'>
                    <Card className='min-w-70 w-fit'>
                        <CardContent className='flex flex-col gap-3 overflow-y-scroll mr-3 pr-3 h-full'>
                            {friends.map((friend, index) => (
                                <div key={index}>
                                    <ContextMenu>
                                        <ContextMenuTrigger>
                                            <Button size={'lg'} variant={'outline'} className={cn('w-full py-8', currentTarget?.id === friend.to.id && 'bg-muted border-neutral-500')} onClick={() => setCurrentTarget(friend.to)}>
                                                <div className="w-full flex items-center gap-3">
                                                    <Avatar>
                                                        <AvatarImage src={friend.to.picture} alt='Hallie Richards' />
                                                        <AvatarFallback><User /></AvatarFallback>
                                                    </Avatar>
                                                    <div className='flex flex-col gap-1 text-left overflow-hidden'>
                                                        <span className='truncate'>{friend.to.name}</span>
                                                        <span className='px-3 bg-orange-400/70 text-amber-950 border border-amber-950/60 rounded-full text-xs truncate'>{friend.to.email}</span>
                                                    </div>
                                                </div>
                                            </Button>
                                        </ContextMenuTrigger>
                                        <ContextMenuContent>
                                            <ContextMenuGroup>
                                                <ContextMenuItem onClick={() => {
                                                    toast.success('Copy successfully!', {
                                                        style: {
                                                            '--normal-bg':
                                                                'color-mix(in oklab, light-dark(var(--color-green-600), var(--color-green-400)) 10%, var(--background))',
                                                            '--normal-text': 'light-dark(var(--color-green-600), var(--color-green-400))',
                                                            '--normal-border': 'light-dark(var(--color-green-600), var(--color-green-400))'
                                                        } as React.CSSProperties,
                                                        position: 'top-center'
                                                    })
                                                    navigator.clipboard.writeText(friend.to.email)
                                                }}>
                                                    <CopyIcon />
                                                    Copy email
                                                </ContextMenuItem>
                                            </ContextMenuGroup>
                                            <ContextMenuSeparator />
                                            <ContextMenuGroup>
                                                <ContextMenuItem variant='destructive' onClick={() => setOpenContextMenu(true)}>
                                                    <UserX />
                                                    Unfriend with {friend.to.name}
                                                </ContextMenuItem>
                                            </ContextMenuGroup>
                                        </ContextMenuContent>
                                    </ContextMenu>
                                    <AlertDialog open={openContextMenu} onOpenChange={setOpenContextMenu}>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Are you absolutely sure unfriend with {friend.to.name}?</AlertDialogTitle>
                                                <AlertDialogDescription>
                                                    This action cannot be undone. {friend.to.name} will be removed from your friend list.
                                                </AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction variant={'destructive'} onClick={() => handleRemoveFriend(friend.to)}>Unfriend</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                </div>
                            ))}
                        </CardContent>
                    </Card>
                    <Card className='flex-1'>
                        <CardContent className="h-full">
                            {currentTarget ?
                                (
                                    <ChatRoom currentTarget={currentTarget} messages={messages} setMessages={setMessages}></ChatRoom>
                                ) : (
                                    <Empty className="h-full bg-muted/30">
                                        <EmptyHeader>
                                            <EmptyMedia variant="icon" className='border'>
                                                <Users />
                                            </EmptyMedia>
                                            <EmptyTitle>No Conversation Selected</EmptyTitle>
                                            <EmptyDescription className="max-w-xs text-pretty">
                                                Start conversation by select from the friend list.
                                            </EmptyDescription>
                                        </EmptyHeader>
                                    </Empty>
                                )}
                        </CardContent>
                    </Card>
                </div>
            )
        },
        {
            name: 'Notification',
            value: 'notification',
            count: notifications.length,
            content: (
                <Card className='w-full h-full'>
                    <CardContent>
                        <Table>
                            <TableHeader>
                                <TableRow className='hover:bg-transparent'>
                                    <TableHead>User</TableHead>
                                    <TableHead>Subject</TableHead>
                                    <TableHead className='w-0 pr-4 text-end'>Actions</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {notifications.length ? notifications.map((notification, index) => (
                                    <TableRow key={index} className='has-data-[state=checked]:bg-muted/50'>
                                        <TableCell>
                                            <div className='flex items-center gap-3'>
                                                <Avatar className='overflow-hidden rounded-sm after:rounded-[inherit]'>
                                                    <AvatarImage src={notification.from.picture} className='rounded-none!' />
                                                    <AvatarFallback className='text-xs'><User /></AvatarFallback>
                                                </Avatar>
                                                <div>
                                                    <div className='font-medium'>{notification.from.name}</div>
                                                    <span className='text-muted-foreground mt-0.5 text-xs'>{notification.from.email}</span>
                                                </div>
                                            </div>
                                        </TableCell>
                                        <TableCell>{notification.subject}</TableCell>
                                        <TableCell>
                                            <div className='flex h-full items-center gap-1'>
                                                <Button variant='destructive' size='icon' className='rounded-full' onClick={() => handleDeny(notification.from)}>
                                                    <X />
                                                </Button>
                                                <Button variant='default' size='icon' className='rounded-full' onClick={() => handleAccept(notification.from)}>
                                                    <Check />
                                                </Button>
                                            </div>
                                        </TableCell>
                                    </TableRow>
                                )) : (
                                    <TableRow>
                                        <TableCell colSpan={3} className='text-center'>
                                            You have no notifications received
                                        </TableCell>
                                    </TableRow>
                                )}
                            </TableBody>
                        </Table>
                    </CardContent>
                </Card>
            )
        },
    ]

    useEffect(() => {
        (async () => {
            const { data: notificationRows } = await axios.get(`/api/notifications/${user.id}`, { signal: controller.signal });

            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            const notifications = notificationRows.map((row: any) => ({
                ...row,
                from: {
                    id: row.from.id,
                    ...extractUserMetaData(row.from.raw_user_meta_data)
                },
                to: {
                    id: row.to.id,
                    ...extractUserMetaData(row.to.raw_user_meta_data)
                },
            }))

            setNotifications(notifications);

            return () => {
                controller.abort();
            }
        })();

        const channel = createClient().channel('friend');

        channel.on('broadcast', { event: user.id }, ({ payload: notification }) => {
            fetchFriends();

            toast(
                <div className='flex items-center gap-2'>
                    <Avatar>
                        <AvatarImage src={notification.from.picture} />
                        <AvatarFallback className='text-xs'><User /></AvatarFallback>
                    </Avatar>
                    <div className='flex flex-col'>
                        <span className='font-bold'>{notification.from.name}</span>
                        <span>{notification.subject}</span>
                    </div>
                </div>,
                { position: 'top-right' }
            )
        }).subscribe();

        return () => {
            channel.unsubscribe();
        }
    }, [fetchFriends, user.id]);

    useEffect(() => {
        const channel = createClient().channel('notification');

        channel.on('broadcast', { event: user.email }, ({ payload: notification }: { payload: ToastNotification }) => {
            setNotifications(prev => [...prev, notification]);
            if (currentTab !== 'notification') {
                toast(
                    <div className='flex items-center gap-2'>
                        <Avatar>
                            <AvatarImage src={notification.from.picture} />
                            <AvatarFallback className='text-xs'><User /></AvatarFallback>
                        </Avatar>
                        <div className='flex flex-col'>
                            <span className='font-bold'>{notification.from.name}</span>
                            <span>{notification.subject}</span>
                        </div>
                    </div>,
                    { position: 'top-right' }
                )
            }
        }).subscribe();

        return () => {
            channel.unsubscribe();
        }
    }, [currentTab, user.email])

    useEffect(() => {
        const channel = createClient().channel('message');

        channel.on('broadcast', { event: user.id }, ({ payload: message }: { payload: MessageData }) => {
            if (currentTarget) {
                setMessages(prev => [...prev, message]);
            }

            if (currentTab !== 'friend' || currentTarget?.id !== message.from.id) {
                toast(
                    <div onClick={() => {
                        setCurrentTab('friend');
                        setCurrentTarget(message.from);
                    }}>
                        <div className='flex items-center gap-2'>
                            <Avatar>
                                <AvatarImage src={message.from.picture} />
                                <AvatarFallback className='text-xs'><User /></AvatarFallback>
                            </Avatar>
                            <div className='flex flex-col'>
                                <span className='font-bold'>{message.from.name}</span>
                                <span>{message.content}</span>
                            </div>
                        </div>
                    </div>,
                    { position: 'top-right' }
                )
            }
        }).subscribe();

        return () => {
            channel.unsubscribe();
        }
    }, [currentTab, currentTarget, user.id]);

    useEffect(() => {
        fetchFriends();
    }, [fetchFriends])

    return (
        <Tabs defaultValue='friend' value={currentTab} className='w-full h-full gap-4'>
            <div className="flex items-center gap-2">
                <Avatar>
                    <AvatarImage src={user?.picture} alt='Hallie Richards' />
                    <AvatarFallback><User /></AvatarFallback>
                </Avatar>
                <span className='text-neutral-800'>Logged as <span className='text-neutral-900 font-bold'>{user?.name}</span></span>
                <Button variant={'destructive'} onClick={handleLogout}>Logout</Button>
            </div>
            <TabsList className='gap-2'>
                {tabs.map(({ name, value, count, }, index) => (
                    <TabsTrigger key={index} value={value} className='gap-1 px-2.5 sm:px-3' onClick={() => setCurrentTab(value)}>
                        {name}
                        {typeof count === 'number' && <Badge className='size-4 px-1 tabular-nums'>{count}</Badge>}
                    </TabsTrigger>
                ))}
                <AddFriend></AddFriend>
            </TabsList>
            {tabs.map(({ value, content }) => (
                <TabsContent key={value} value={value}>{content}</TabsContent>
            ))}
        </Tabs>
    )
}

