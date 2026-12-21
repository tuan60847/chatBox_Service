import { CallProvider, CallStatus, CallType } from '@prisma/client';
export declare class CreateCallDto {
    conversationId: string;
    callerId: number;
    type: CallType;
    status?: CallStatus | null;
    provider?: CallProvider | null;
    roomKey: string;
    providerRoomId?: string | null;
    answeredAt?: string | null;
    endedAt?: string | null;
    durationSeconds?: number | null;
}
