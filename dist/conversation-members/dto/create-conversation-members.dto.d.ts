import { ConversationRole } from '@prisma/client';
export declare class CreateConversationMemberDto {
    conversationId: string;
    userId: number;
    role?: ConversationRole | null;
    isMuted?: boolean | null;
    isArchived?: boolean | null;
}
