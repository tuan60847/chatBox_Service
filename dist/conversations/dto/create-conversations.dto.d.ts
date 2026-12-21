import { ConversationType } from '@prisma/client';
export declare class CreateConversationDto {
    type: ConversationType;
    name?: string | null;
    avatar?: string | null;
    teamId?: number | null;
    createdBy: number;
}
