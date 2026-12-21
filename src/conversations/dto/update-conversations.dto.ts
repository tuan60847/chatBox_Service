import { PartialType } from '@nestjs/mapped-types';
import { CreateConversationDto } from './create-conversations.dto';

export class UpdateConversationDto extends PartialType(CreateConversationDto) {}
