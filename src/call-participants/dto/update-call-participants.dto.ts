import { PartialType } from '@nestjs/mapped-types';
import { CreateCallParticipantDto } from './create-call-participants.dto';

export class UpdateCallParticipantDto extends PartialType(CreateCallParticipantDto) {}
