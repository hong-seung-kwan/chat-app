export interface Message {
    id: string;
    user: string;
    text: string;
    timestamp: string;
    isMe: boolean;
}

export interface ChatRoom {
    id: string;
    name: string;
    lastMessage: string;
    unreadCount: number;
    participants: string[];
}

export interface User {
    id: string;
    name: string;
    isOnline: boolean;
}