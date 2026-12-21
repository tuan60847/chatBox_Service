import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { MessageReadsService } from '../services/message-reads.service';

describe('MessageReadsService', () => {
  let service: MessageReadsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MessageReadsService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<MessageReadsService>(MessageReadsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
