import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { TeamMembersService } from '../services/team-members.service';

describe('TeamMembersService', () => {
  let service: TeamMembersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [TeamMembersService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<TeamMembersService>(TeamMembersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
