import { ConversationMembersService } from '../services/conversation-members.service';
import { CreateConversationMemberDto } from '../dto/create-conversation-members.dto';
import { UpdateConversationMemberDto } from '../dto/update-conversation-members.dto';
export declare class ConversationMembersController {
    private readonly service;
    constructor(service: ConversationMembersService);
    create(dto: CreateConversationMemberDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(conversationId: string, userId: string): Promise<any>;
    update(conversationId: string, userId: string, dto: UpdateConversationMemberDto): Promise<any>;
    remove(conversationId: string, userId: string): Promise<any>;
}
