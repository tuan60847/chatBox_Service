import { TeamInviteStatus } from '@prisma/client';
export declare class CreateTeamInviteDto {
    teamId: number;
    inviterId: number;
    inviteeUserId?: number | null;
    inviteeUsername?: string | null;
    tokenHash?: string | null;
    status?: TeamInviteStatus | null;
    expiresAt?: string | null;
    acceptedAt?: string | null;
}
