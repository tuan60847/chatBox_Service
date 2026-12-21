import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsDateString, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { CallProvider, CallStatus, CallType } from '@prisma/client';

export class CreateCallDto {
  @ApiPropertyOptional({ description: 'conversationId' })
  @IsString()
  conversationId!: string;

  @ApiPropertyOptional({ description: 'callerId' })
  @Type(() => Number)
  @IsInt()
  callerId!: number;

  @ApiPropertyOptional({ description: 'type' })
  @IsEnum(CallType)
  type!: CallType;

  @ApiPropertyOptional({ description: 'status' })
  @IsOptional()
  @IsEnum(CallStatus)
  status?: CallStatus | null;

  @ApiPropertyOptional({ description: 'provider' })
  @IsOptional()
  @IsEnum(CallProvider)
  provider?: CallProvider | null;

  @ApiPropertyOptional({ description: 'roomKey' })
  @IsString()
  roomKey!: string;

  @ApiPropertyOptional({ description: 'providerRoomId' })
  @IsOptional()
  @IsString()
  providerRoomId?: string | null;

  @ApiPropertyOptional({ description: 'answeredAt' })
  @IsOptional()
  @IsDateString()
  answeredAt?: string | null;

  @ApiPropertyOptional({ description: 'endedAt' })
  @IsOptional()
  @IsDateString()
  endedAt?: string | null;

  @ApiPropertyOptional({ description: 'durationSeconds' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  durationSeconds?: number | null;

}
