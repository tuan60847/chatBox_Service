import { PrismaService } from '../../prisma/prisma.service';
import { CreateTeamDto } from '../dto/create-teams.dto';
import { UpdateTeamDto } from '../dto/update-teams.dto';
export declare class TeamsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateTeamDto): Promise<any>;
    update(id: string, dto: UpdateTeamDto): Promise<any>;
    remove(id: string): Promise<any>;
}
