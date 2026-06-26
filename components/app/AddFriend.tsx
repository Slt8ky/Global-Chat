'use client';

import {
    AlertDialog,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger
} from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from '@/components/ui/input-group';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import axios from 'axios';
import { useUser } from '@/context/UserProvider';
import { createClient } from '@/utils/supabase/client';
import { NotificationData } from '@/lib/types';
import { CheckIcon, CopyIcon, UserPlus } from 'lucide-react';
import { Separator } from '../ui/separator';

type Message = {
    isSuccess?: boolean,
    message: string
}

export function AddFriend() {
    const { user } = useUser();
    const { signal } = new AbortController();

    const handleAddFriend = async () => {
        try {
            if (!user || !input.trim().length) return;
            const email = input.trim() + '@gmail.com';
            setLoading(true);
            const { data: message }: { data: Message } = await axios.post('/api/notifications', {
                from: user.id,
                email
            }, { signal });
            setMessage(message);

            if (message.isSuccess) {
                const payload: Pick<NotificationData, 'from' | 'subject'> & { to: { email: string } } = {
                    from: user,
                    to: { email: user.email },
                    subject: 'You recieved an friend request!'
                }

                await createClient().channel('notification').send({
                    event: email,
                    type: 'broadcast',
                    payload
                })
            }
        } catch (error) {
            if (typeof error === 'string') setMessage({ message: error });
        } finally {
            setLoading(false);
        }
    }

    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState<{ isSuccess?: boolean, message: string }>({
        message: ''
    });
    const [copied, setCopied] = useState(false)
    const handleCopy = async () => {
        if (!user) return;
        await navigator.clipboard.writeText(user.email);
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>
                <Button variant='default'>
                    <UserPlus size={16} strokeWidth={2.25} />
                    Add friend
                </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Your friend{"'"}s email</AlertDialogTitle>
                    <AlertDialogDescription className='w-full' asChild>
                        <div>
                            <InputGroup>
                                <InputGroupInput id={'email'} className='text-neutral-900' placeholder="example" autoComplete='off' value={input} onChange={(e) => setInput(e.target.value)} />
                                <InputGroupAddon align='inline-end' className='text-foreground font-normal'>
                                    @gmail.com
                                </InputGroupAddon>
                            </InputGroup>
                            <div className={cn('break-all mt-2', message.isSuccess ? 'text-green-500' : 'text-red-500')}>{message.message}</div>
                            <div className="relative mt-4">
                                <div className="absolute inset-0 flex items-center">
                                    <Separator />
                                </div>
                                <div className="relative flex justify-center text-xs uppercase">
                                    <span className="bg-background px-2 text-muted-foreground">Or share your email</span>
                                </div>
                            </div>
                        </div>
                    </AlertDialogDescription>
                    <AlertDialogTitle>Your email</AlertDialogTitle>
                    <AlertDialogDescription className='w-full' asChild>
                        <div className='flex flex-col gap-3'>
                            <InputGroup className="w-full max-w-sm bg-background">
                                <InputGroupInput defaultValue={user?.email} readOnly className='text-neutral-900' />
                                <InputGroupAddon align="inline-end">
                                    <InputGroupButton aria-label="Copy" onClick={handleCopy} size="icon-xs">
                                        {copied ? <CheckIcon /> : <CopyIcon />}
                                    </InputGroupButton>
                                </InputGroupAddon>
                            </InputGroup>
                        </div>
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Close</AlertDialogCancel>
                    <Button className={cn(loading && 'disabled shimmer shimmer-bg shimmer-color-white/20 bg-neutral-700')} onClick={handleAddFriend}>Send Request</Button>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}