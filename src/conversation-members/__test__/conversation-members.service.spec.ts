import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../../prisma/prisma.service';
import { ConversationMembersService } from '../services/conversation-members.service';

describe('ConversationMembersService', () => {
  let service: ConversationMembersService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ConversationMembersService, { provide: PrismaService, useValue: {} }],
    }).compile();
    service = module.get<ConversationMembersService>(ConversationMembersService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
