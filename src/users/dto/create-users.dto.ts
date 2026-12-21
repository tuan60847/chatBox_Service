import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreateUserDto {
  @ApiPropertyOptional({ description: 'username' })
  @IsString()
  username!: string;

  @ApiPropertyOptional({ description: 'fullName' })
  @IsString()
  fullName!: string;

  @ApiPropertyOptional({ description: 'passwordHash' })
  @IsString()
  passwordHash!: string;

}
