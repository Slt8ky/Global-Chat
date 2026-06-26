import { ReactNode } from "react";

export type UserData = {
    id: string;
    email: string;
    name: string;
    picture: string;
}

export type FriendData = {
    created_at: string;
    from: UserData;
    to: UserData;
}

export type NotificationData = {
    from: UserData;
    to: UserData;
    subject: string;
    is_readed: boolean;
    created_at: string;
}

export type MessageData = {
    content: string | ReactNode;
    created_at: string;
    from: UserData,
    message_id: 48,
    to: UserData
}

export type ToastNotification = Pick<NotificationData, 'from' | 'subject'> & { to: { email: string } };