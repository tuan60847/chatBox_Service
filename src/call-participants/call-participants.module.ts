import { Module } from '@nestjs/common';
import { CallParticipantsController } from './controllers/call-participants.controller';
import { CallParticipantsService } from './services/call-participants.service';

@Module({
  controllers: [CallParticipantsController],
  providers: [CallParticipantsService],
  exports: [CallParticipantsService],
})
export class CallParticipantsModule {}
