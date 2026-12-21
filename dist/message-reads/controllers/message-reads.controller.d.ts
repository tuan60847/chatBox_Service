import { MessageReadsService } from '../services/message-reads.service';
import { CreateMessageReadDto } from '../dto/create-message-reads.dto';
import { UpdateMessageReadDto } from '../dto/update-message-reads.dto';
export declare class MessageReadsController {
    private readonly service;
    constructor(service: MessageReadsService);
    create(dto: CreateMessageReadDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(messageId: string, userId: string): Promise<any>;
    update(messageId: string, userId: string, dto: UpdateMessageReadDto): Promise<any>;
    remove(messageId: string, userId: string): Promise<any>;
}
