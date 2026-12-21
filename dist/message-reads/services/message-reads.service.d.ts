import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageReadDto } from '../dto/create-message-reads.dto';
import { UpdateMessageReadDto } from '../dto/update-message-reads.dto';
export declare class MessageReadsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(messageId: string, userId: string): Promise<any>;
    create(dto: CreateMessageReadDto): Promise<any>;
    update(messageId: string, userId: string, dto: UpdateMessageReadDto): Promise<any>;
    remove(messageId: string, userId: string): Promise<any>;
}
