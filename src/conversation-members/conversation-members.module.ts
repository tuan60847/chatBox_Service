import { Module } from '@nestjs/common';
import { ConversationMembersController } from './controllers/conversation-members.controller';
import { ConversationMembersService } from './services/conversation-members.service';

@Module({
  controllers: [ConversationMembersController],
  providers: [ConversationMembersService],
  exports: [ConversationMembersService],
})
export class ConversationMembersModule {}
