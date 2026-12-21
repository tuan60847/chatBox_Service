import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageDto } from '../dto/create-messages.dto';
import { UpdateMessageDto } from '../dto/update-messages.dto';
export declare class MessagesService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateMessageDto): Promise<any>;
    update(id: string, dto: UpdateMessageDto): Promise<any>;
    remove(id: string): Promise<any>;
}
