import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { MessageType } from '@prisma/client';

export class CreateMessageDto {
  @ApiPropertyOptional({ description: 'conversationId' })
  @IsString()
  conversationId!: string;

  @ApiPropertyOptional({ description: 'senderId' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  senderId?: number | null;

  @ApiPropertyOptional({ description: 'messageType' })
  @IsOptional()
  @IsEnum(MessageType)
  messageType?: MessageType | null;

  @ApiPropertyOptional({ description: 'content' })
  @IsOptional()
  @IsString()
  content?: string | null;

  @ApiPropertyOptional({ description: 'replyToId' })
  @IsOptional()
  @IsString()
  replyToId?: string | null;

}
