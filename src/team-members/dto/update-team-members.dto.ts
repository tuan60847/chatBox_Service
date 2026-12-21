import { PartialType } from '@nestjs/mapped-types';
import { CreateTeamMemberDto } from './create-team-members.dto';

export class UpdateTeamMemberDto extends PartialType(CreateTeamMemberDto) {}
