import { PartialType } from '@nestjs/mapped-types';
import { CreateConversationMemberDto } from './create-conversation-members.dto';

export class UpdateConversationMemberDto extends PartialType(CreateConversationMemberDto) {}
