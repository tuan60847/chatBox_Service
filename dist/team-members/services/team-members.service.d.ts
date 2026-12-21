import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeamMemberDto } from '../dto/create-team-members.dto';
import { UpdateTeamMemberDto } from '../dto/update-team-members.dto';
export declare class TeamMembersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(teamId: string, userId: string): Promise<any>;
    create(dto: CreateTeamMemberDto): Promise<any>;
    update(teamId: string, userId: string, dto: UpdateTeamMemberDto): Promise<any>;
    remove(teamId: string, userId: string): Promise<any>;
}
