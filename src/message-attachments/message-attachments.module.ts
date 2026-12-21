import { Module } from '@nestjs/common';
import { MessageAttachmentsController } from './controllers/message-attachments.controller';
import { MessageAttachmentsService } from './services/message-attachments.service';

@Module({
  controllers: [MessageAttachmentsController],
  providers: [MessageAttachmentsService],
  exports: [MessageAttachmentsService],
})
export class MessageAttachmentsModule {}
