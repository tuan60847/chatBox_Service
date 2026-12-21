import { Module } from '@nestjs/common';
import { TeamInvitesController } from './controllers/team-invites.controller';
import { TeamInvitesService } from './services/team-invites.service';

@Module({
  controllers: [TeamInvitesController],
  providers: [TeamInvitesService],
  exports: [TeamInvitesService],
})
export class TeamInvitesModule {}
