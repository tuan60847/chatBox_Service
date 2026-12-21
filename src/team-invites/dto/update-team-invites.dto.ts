import { PartialType } from '@nestjs/mapped-types';
import { CreateTeamInviteDto } from './create-team-invites.dto';

export class UpdateTeamInviteDto extends PartialType(CreateTeamInviteDto) {}
