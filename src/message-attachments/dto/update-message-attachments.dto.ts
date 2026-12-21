import { PartialType } from '@nestjs/mapped-types';
import { CreateMessageAttachmentDto } from './create-message-attachments.dto';

export class UpdateMessageAttachmentDto extends PartialType(CreateMessageAttachmentDto) {}
