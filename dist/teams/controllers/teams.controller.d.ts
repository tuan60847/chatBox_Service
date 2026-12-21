import { TeamsService } from '../services/teams.service';
import { CreateTeamDto } from '../dto/create-teams.dto';
import { UpdateTeamDto } from '../dto/update-teams.dto';
export declare class TeamsController {
    private readonly service;
    constructor(service: TeamsService);
    create(dto: CreateTeamDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateTeamDto): Promise<any>;
    remove(id: string): Promise<any>;
}
