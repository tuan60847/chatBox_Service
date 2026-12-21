import { ParticipantStatus } from '@prisma/client';
export declare class CreateCallParticipantDto {
    callId: string;
    userId: number;
    status?: ParticipantStatus | null;
    answeredAt?: string | null;
    joinedAt?: string | null;
    leftAt?: string | null;
}
