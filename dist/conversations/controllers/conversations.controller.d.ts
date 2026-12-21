import { ConversationsService } from '../services/conversations.service';
import { CreateConversationDto } from '../dto/create-conversations.dto';
import { UpdateConversationDto } from '../dto/update-conversations.dto';
export declare class ConversationsController {
    private readonly service;
    constructor(service: ConversationsService);
    create(dto: CreateConversationDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateConversationDto): Promise<any>;
    remove(id: string): Promise<any>;
}
