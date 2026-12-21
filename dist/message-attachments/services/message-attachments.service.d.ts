import { PrismaService } from '../../prisma/prisma.service';
import { CreateMessageAttachmentDto } from '../dto/create-message-attachments.dto';
import { UpdateMessageAttachmentDto } from '../dto/update-message-attachments.dto';
export declare class MessageAttachmentsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateMessageAttachmentDto): Promise<any>;
    update(id: string, dto: UpdateMessageAttachmentDto): Promise<any>;
    remove(id: string): Promise<any>;
}
