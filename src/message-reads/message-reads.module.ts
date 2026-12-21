import { Module } from '@nestjs/common';
import { MessageReadsController } from './controllers/message-reads.controller';
import { MessageReadsService } from './services/message-reads.service';

@Module({
  controllers: [MessageReadsController],
  providers: [MessageReadsService],
  exports: [MessageReadsService],
})
export class MessageReadsModule {}
