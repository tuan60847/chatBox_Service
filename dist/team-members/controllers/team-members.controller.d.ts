import { TeamMembersService } from '../services/team-members.service';
import { CreateTeamMemberDto } from '../dto/create-team-members.dto';
import { UpdateTeamMemberDto } from '../dto/update-team-members.dto';
export declare class TeamMembersController {
    private readonly service;
    constructor(service: TeamMembersService);
    create(dto: CreateTeamMemberDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(teamId: string, userId: string): Promise<any>;
    update(teamId: string, userId: string, dto: UpdateTeamMemberDto): Promise<any>;
    remove(teamId: string, userId: string): Promise<any>;
}
