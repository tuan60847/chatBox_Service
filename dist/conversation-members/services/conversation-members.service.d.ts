import { PrismaService } from '../../prisma/prisma.service';
import { CreateConversationMemberDto } from '../dto/create-conversation-members.dto';
import { UpdateConversationMemberDto } from '../dto/update-conversation-members.dto';
export declare class ConversationMembersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(conversationId: string, userId: string): Promise<any>;
    create(dto: CreateConversationMemberDto): Promise<any>;
    update(conversationId: string, userId: string, dto: UpdateConversationMemberDto): Promise<any>;
    remove(conversationId: string, userId: string): Promise<any>;
}
