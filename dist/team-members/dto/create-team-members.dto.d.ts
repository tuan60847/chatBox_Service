import { TeamRole } from '@prisma/client';
export declare class CreateTeamMemberDto {
    teamId: number;
    userId: number;
    role?: TeamRole | null;
}
