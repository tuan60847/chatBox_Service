import { MessagesService } from '../services/messages.service';
import { CreateMessageDto } from '../dto/create-messages.dto';
import { UpdateMessageDto } from '../dto/update-messages.dto';
export declare class MessagesController {
    private readonly service;
    constructor(service: MessagesService);
    create(dto: CreateMessageDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateMessageDto): Promise<any>;
    remove(id: string): Promise<any>;
}
