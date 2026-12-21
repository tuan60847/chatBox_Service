import { CallParticipantsService } from '../services/call-participants.service';
import { CreateCallParticipantDto } from '../dto/create-call-participants.dto';
import { UpdateCallParticipantDto } from '../dto/update-call-participants.dto';
export declare class CallParticipantsController {
    private readonly service;
    constructor(service: CallParticipantsService);
    create(dto: CreateCallParticipantDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(callId: string, userId: string): Promise<any>;
    update(callId: string, userId: string, dto: UpdateCallParticipantDto): Promise<any>;
    remove(callId: string, userId: string): Promise<any>;
}
