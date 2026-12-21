import { PartialType } from '@nestjs/mapped-types';
import { CreateCallEventDto } from './create-call-events.dto';

export class UpdateCallEventDto extends PartialType(CreateCallEventDto) {}
