import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { CallEventType } from '@prisma/client';

export class CreateCallEventDto {
  @ApiPropertyOptional({ description: 'callId' })
  @IsString()
  callId!: string;

  @ApiPropertyOptional({ description: 'actorId' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  actorId?: number | null;

  @ApiPropertyOptional({ description: 'eventType' })
  @IsEnum(CallEventType)
  eventType!: CallEventType;

  @ApiPropertyOptional({ description: 'metadata' })
  @IsOptional()
  metadata?: unknown | null;

}
