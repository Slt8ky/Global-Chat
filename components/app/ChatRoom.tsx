'use client';

import { Button } from '@/components/ui/button';
import { InputGroup, InputGroupAddon, InputGroupInput } from '@/components/ui/input-group';
import { useUser } from "@/context/UserProvider";
import { MessageData, UserData } from '@/lib/types';
import { cn, extractUserMetaData } from '@/lib/utils';
import { createClient } from '@/utils/supabase/client';
import axios from "axios";
import { SendHorizonalIcon, User } from 'lucide-react';
import { Dispatch, SetStateAction, useCallback, useEffect, useRef, useState } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { Card, CardContent } from "../ui/card";
import { Message } from './Message';

const controller = new AbortController();

export function ChatRoom({
    currentTarget,
    messages,
    setMessages
}: {
    currentTarget: UserData;
    messages: MessageData[]
    setMessages: Dispatch<SetStateAction<MessageData[]>>
}) {
    const handleSendMessage = async () => {
        if (!user) return;

        const content = input.trim();
        if (!content.length) return;
        const { data: [data] } = await axios.post('/api/messages', { from: user.id, to: currentTarget.id, content }, { signal: controller.signal });

        const message: MessageData = {
            ...data,
            created_at: new Date(data.created_at).toLocaleTimeString(),
            from: {
                id: data.from.id,
                ...extractUserMetaData(data.from.raw_user_meta_data)
            },
            to: {
                id: data.to.id,
                ...extractUserMetaData(data.to.raw_user_meta_data)
            },
        }

        await createClient().channel('message').send({
            event: currentTarget.id,
            type: 'broadcast',
            payload: message
        });

        message.content = <Message content={content} />

        setInput('');
        setMessages(prev => [...prev, message]);
    }

    const scrollableRef = useRef<HTMLDivElement>(null);
    const [input, setInput] = useState('');
    const { user } = useUser();

    const fetchMessage = useCallback(async () => {
        if (!user) return;

        const { data } = await axios.get('/api/messages', {
            signal: controller.signal,
            params: {
                from: user.id,
                to: currentTarget.id
            }
        });

        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const messages = data.map((row: any) => ({
            ...row,
            content: <Message content={row.content} />,
            created_at: new Date(row.created_at).toLocaleTimeString(),
            from: {
                id: row.from.id,
                ...extractUserMetaData(row.from.raw_user_meta_data)
            },
            to: {
                id: row.to.id,
                ...extractUserMetaData(row.to.raw_user_meta_data)
            },
        }))

        setMessages(messages);
    }, [currentTarget.id, setMessages, user])

    useEffect(() => {
        if (scrollableRef.current) {
            scrollableRef.current.scrollTo({
                top: scrollableRef.current.scrollHeight
            })
        }
    }, [messages])

    useEffect(() => {
        fetchMessage();
    }, [fetchMessage])

    return (
        <div className="w-full h-full flex flex-col gap-3">
            <Card className='flex-1'>
                <CardContent ref={scrollableRef} className='h-full overflow-y-scroll p-5 mr-3'>
                    <div className='flex flex-col gap-3'>
                        {messages.map((message, index) => {
                            const isUser = message.from.email === user?.email;
                            return (
                                <Card key={index} className={cn("w-fit max-w-1/2 p-0", isUser && 'ml-auto')}>
                                    <CardContent className="p-0">
                                        <div className={cn("p-3 flex items-center gap-2", isUser && 'text-right flex-row-reverse')}>
                                            <Avatar size='lg'>
                                                <AvatarImage src={message.from.picture}></AvatarImage>
                                                <AvatarFallback><User /></AvatarFallback>
                                            </Avatar>
                                            <div className="flex flex-col gap-1">
                                                <div className='font-semibold'>{message.from.name}</div>
                                                <div className='text-neutral-800'>{message.created_at}</div>
                                            </div>
                                        </div>
                                        <div className={cn('p-3 bg-neutral-100 border-t border-neutral-200', isUser && 'text-right')}>{message.content}</div>
                                    </CardContent>
                                </Card>
                            )
                        })}
                    </div>
                </CardContent>
            </Card>
            <InputGroup className="py-6">
                <InputGroupInput placeholder={`Message to ${currentTarget.email}`} value={input} onChange={(e) => setInput(e.target.value)} onKeyUp={(e) => {
                    if (e.key === 'Enter') handleSendMessage();
                }} />
                <InputGroupAddon align='inline-end'>
                    <Button
                        variant='ghost'
                        size='icon'
                        className='text-muted-foreground focus-visible:ring-ring/50 rounded-l-none hover:bg-transparent'
                        onClick={handleSendMessage}
                    >
                        <SendHorizonalIcon />
                        <span className='sr-only'>Subscribe</span>
                    </Button>
                </InputGroupAddon>
            </InputGroup>
        </div>
    )
}