import { PartialType } from '@nestjs/mapped-types';
import { CreateCallDto } from './create-calls.dto';

export class UpdateCallDto extends PartialType(CreateCallDto) {}
