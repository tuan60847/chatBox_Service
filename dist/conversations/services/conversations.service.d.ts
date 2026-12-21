import { PrismaService } from '../../prisma/prisma.service';
import { CreateConversationDto } from '../dto/create-conversations.dto';
import { UpdateConversationDto } from '../dto/update-conversations.dto';
export declare class ConversationsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateConversationDto): Promise<any>;
    update(id: string, dto: UpdateConversationDto): Promise<any>;
    remove(id: string): Promise<any>;
}
