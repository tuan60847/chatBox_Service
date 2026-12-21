import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { TeamInvitesService } from '../services/team-invites.service';

describe('TeamInvitesService', () => {
  let service: TeamInvitesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TeamInvitesService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<TeamInvitesService>(TeamInvitesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
