import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateMessageReadDto {
  @ApiPropertyOptional({ description: 'messageId' })
  @IsString()
  messageId!: string;

  @ApiPropertyOptional({ description: 'userId' })
  @Type(() => Number)
  @IsInt()
  userId!: number;

}
