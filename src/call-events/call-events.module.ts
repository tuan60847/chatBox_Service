import { Module } from '@nestjs/common';
import { CallEventsController } from './controllers/call-events.controller';
import { CallEventsService } from './services/call-events.service';

@Module({
  controllers: [CallEventsController],
  providers: [CallEventsService],
  exports: [CallEventsService],
})
export class CallEventsModule {}
