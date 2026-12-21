import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { CallEventsService } from '../services/call-events.service';

describe('CallEventsService', () => {
  let service: CallEventsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CallEventsService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<CallEventsService>(CallEventsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
