import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { CallParticipantsService } from '../services/call-participants.service';

describe('CallParticipantsService', () => {
  let service: CallParticipantsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CallParticipantsService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<CallParticipantsService>(CallParticipantsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
