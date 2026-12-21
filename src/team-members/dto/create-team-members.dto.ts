import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional } from 'class-validator';
import { Type } from 'class-transformer';
import { TeamRole } from '@prisma/client';

export class CreateTeamMemberDto {
  @ApiPropertyOptional({ description: 'teamId' })
  @Type(() => Number)
  @IsInt()
  teamId!: number;

  @ApiPropertyOptional({ description: 'userId' })
  @Type(() => Number)
  @IsInt()
  userId!: number;

  @ApiPropertyOptional({ description: 'role' })
  @IsOptional()
  @IsEnum(TeamRole)
  role?: TeamRole | null;

}
