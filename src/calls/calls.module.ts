import { Module } from '@nestjs/common';
import { CallsController } from './controllers/calls.controller';
import { CallsService } from './services/calls.service';

@Module({
  controllers: [CallsController],
  providers: [CallsService],
  exports: [CallsService],
})
export class CallsModule {}
