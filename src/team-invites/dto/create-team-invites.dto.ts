import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { TeamInviteStatus } from '@prisma/client';

export class CreateTeamInviteDto {
  @ApiPropertyOptional({ description: 'teamId' })
  @Type(() => Number)
  @IsInt()
  teamId!: number;

  @ApiPropertyOptional({ description: 'inviterId' })
  @Type(() => Number)
  @IsInt()
  inviterId!: number;

  @ApiPropertyOptional({ description: 'inviteeUserId' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  inviteeUserId?: number | null;

  @ApiPropertyOptional({ description: 'inviteeUsername' })
  @IsOptional()
  @IsString()
  inviteeUsername?: string | null;

  @ApiPropertyOptional({ description: 'tokenHash' })
  @IsOptional()
  @IsString()
  tokenHash?: string | null;

  @ApiPropertyOptional({ description: 'status' })
  @IsOptional()
  @IsEnum(TeamInviteStatus)
  status?: TeamInviteStatus | null;

  @ApiPropertyOptional({ description: 'expiresAt' })
  @IsOptional()
  @IsDateString()
  expiresAt?: string | null;

  @ApiPropertyOptional({ description: 'acceptedAt' })
  @IsOptional()
  @IsDateString()
  acceptedAt?: string | null;

}
