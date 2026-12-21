import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBoolean, IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { ConversationRole } from '@prisma/client';

export class CreateConversationMemberDto {
  @ApiPropertyOptional({ description: 'conversationId' })
  @IsString()
  conversationId!: string;

  @ApiPropertyOptional({ description: 'userId' })
  @Type(() => Number)
  @IsInt()
  userId!: number;

  @ApiPropertyOptional({ description: 'role' })
  @IsOptional()
  @IsEnum(ConversationRole)
  role?: ConversationRole | null;

  @ApiPropertyOptional({ description: 'isMuted' })
  @IsOptional()
  @IsBoolean()
  isMuted?: boolean | null;

  @ApiPropertyOptional({ description: 'isArchived' })
  @IsOptional()
  @IsBoolean()
  isArchived?: boolean | null;

}
