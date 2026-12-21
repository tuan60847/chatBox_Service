import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeamInviteDto } from '../dto/create-team-invites.dto';
import { UpdateTeamInviteDto } from '../dto/update-team-invites.dto';
export declare class TeamInvitesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateTeamInviteDto): Promise<any>;
    update(id: string, dto: UpdateTeamInviteDto): Promise<any>;
    remove(id: string): Promise<any>;
}
