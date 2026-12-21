import { MessageType } from '@prisma/client';
export declare class CreateMessageDto {
    conversationId: string;
    senderId?: number | null;
    messageType?: MessageType | null;
    content?: string | null;
    replyToId?: string | null;
}
