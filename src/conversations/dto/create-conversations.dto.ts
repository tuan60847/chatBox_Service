import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ConversationType } from '@prisma/client';

export class CreateConversationDto {
  @ApiPropertyOptional({ description: 'type' })
  @IsEnum(ConversationType)
  type!: ConversationType;

  @ApiPropertyOptional({ description: 'name' })
  @IsOptional()
  @IsString()
  name?: string | null;

  @ApiPropertyOptional({ description: 'avatar' })
  @IsOptional()
  @IsString()
  avatar?: string | null;

  @ApiPropertyOptional({ description: 'teamId' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  teamId?: number | null;

  @ApiPropertyOptional({ description: 'createdBy' })
  @Type(() => Number)
  @IsInt()
  createdBy!: number;

}
