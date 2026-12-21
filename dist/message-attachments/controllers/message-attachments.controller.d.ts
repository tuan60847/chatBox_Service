import { MessageAttachmentsService } from '../services/message-attachments.service';
import { CreateMessageAttachmentDto } from '../dto/create-message-attachments.dto';
import { UpdateMessageAttachmentDto } from '../dto/update-message-attachments.dto';
export declare class MessageAttachmentsController {
    private readonly service;
    constructor(service: MessageAttachmentsService);
    create(dto: CreateMessageAttachmentDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateMessageAttachmentDto): Promise<any>;
    remove(id: string): Promise<any>;
}
