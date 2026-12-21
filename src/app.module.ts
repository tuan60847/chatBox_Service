import { Module } from '@nestjs/common';
import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { TeamsModule } from './teams/teams.module';
import { TeamMembersModule } from './team-members/team-members.module';
import { TeamInvitesModule } from './team-invites/team-invites.module';
import { ConversationsModule } from './conversations/conversations.module';
import { ConversationMembersModule } from './conversation-members/conversation-members.module';
import { MessagesModule } from './messages/messages.module';
import { MessageReadsModule } from './message-reads/message-reads.module';
import { MessageAttachmentsModule } from './message-attachments/message-attachments.module';
import { CallsModule } from './calls/calls.module';
import { CallParticipantsModule } from './call-participants/call-participants.module';
import { CallEventsModule } from './call-events/call-events.module';
import { ConfigModule } from '@nestjs/config';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    UsersModule,
    TeamsModule,
    TeamMembersModule,
    TeamInvitesModule,
    ConversationsModule,
    ConversationMembersModule,
    MessagesModule,
    MessageReadsModule,
    MessageAttachmentsModule,
    CallsModule,
    CallParticipantsModule,
    CallEventsModule,
  ],
})
export class AppModule {}