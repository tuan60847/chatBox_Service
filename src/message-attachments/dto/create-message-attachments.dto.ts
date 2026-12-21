import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsEnum, IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { AttachmentType } from '@prisma/client';

export class CreateMessageAttachmentDto {
  @ApiPropertyOptional({ description: 'messageId' })
  @IsString()
  messageId!: string;

  @ApiPropertyOptional({ description: 'type' })
  @IsEnum(AttachmentType)
  type!: AttachmentType;

  @ApiPropertyOptional({ description: 'fileName' })
  @IsString()
  fileName!: string;

  @ApiPropertyOptional({ description: 'fileUrl' })
  @IsString()
  fileUrl!: string;

  @ApiPropertyOptional({ description: 'publicId' })
  @IsOptional()
  @IsString()
  publicId?: string | null;

  @ApiPropertyOptional({ description: 'mimeType' })
  @IsOptional()
  @IsString()
  mimeType?: string | null;

  @ApiPropertyOptional({ description: 'format' })
  @IsOptional()
  @IsString()
  format?: string | null;

  @ApiPropertyOptional({ description: 'fileSize' })
  @IsOptional()
  @IsString()
  fileSize?: string | null;

  @ApiPropertyOptional({ description: 'thumbnailUrl' })
  @IsOptional()
  @IsString()
  thumbnailUrl?: string | null;

  @ApiPropertyOptional({ description: 'width' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  width?: number | null;

  @ApiPropertyOptional({ description: 'height' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  height?: number | null;

  @ApiPropertyOptional({ description: 'durationSeconds' })
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  durationSeconds?: number | null;

}
