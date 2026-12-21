import { PartialType } from '@nestjs/mapped-types';
import { CreateMessageReadDto } from './create-message-reads.dto';

export class UpdateMessageReadDto extends PartialType(CreateMessageReadDto) {}
