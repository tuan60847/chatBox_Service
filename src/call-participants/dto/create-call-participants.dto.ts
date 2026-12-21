import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ParticipantStatus } from '@prisma/client';

export class CreateCallParticipantDto {
  @ApiPropertyOptional({ description: 'callId' })
  @IsString()
  callId!: string;

  @ApiPropertyOptional({ description: 'userId' })
  @Type(() => Number)
  @IsInt()
  userId!: number;

  @ApiPropertyOptional({ description: 'status' })
  @IsOptional()
  @IsEnum(ParticipantStatus)
  status?: ParticipantStatus | null;

  @ApiPropertyOptional({ description: 'answeredAt' })
  @IsOptional()
  @IsDateString()
  answeredAt?: string | null;

  @ApiPropertyOptional({ description: 'joinedAt' })
  @IsOptional()
  @IsDateString()
  joinedAt?: string | null;

  @ApiPropertyOptional({ description: 'leftAt' })
  @IsOptional()
  @IsDateString()
  leftAt?: string | null;

}
