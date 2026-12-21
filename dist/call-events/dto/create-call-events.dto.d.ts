import { CallEventType } from '@prisma/client';
export declare class CreateCallEventDto {
    callId: string;
    actorId?: number | null;
    eventType: CallEventType;
    metadata?: unknown | null;
}
