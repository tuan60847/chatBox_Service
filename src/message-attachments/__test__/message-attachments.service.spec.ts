import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { MessageAttachmentsService } from '../services/message-attachments.service';

describe('MessageAttachmentsService', () => {
  let service: MessageAttachmentsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [MessageAttachmentsService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<MessageAttachmentsService>(MessageAttachmentsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
