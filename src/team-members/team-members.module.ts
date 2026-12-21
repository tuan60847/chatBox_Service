import { Module } from '@nestjs/common';
import { TeamMembersController } from './controllers/team-members.controller';
import { TeamMembersService } from './services/team-members.service';

@Module({
  controllers: [TeamMembersController],
  providers: [TeamMembersService],
  exports: [TeamMembersService],
})
export class TeamMembersModule {}
