import { CallEventsService } from '../services/call-events.service';
import { CreateCallEventDto } from '../dto/create-call-events.dto';
import { UpdateCallEventDto } from '../dto/update-call-events.dto';
export declare class CallEventsController {
    private readonly service;
    constructor(service: CallEventsService);
    create(dto: CreateCallEventDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateCallEventDto): Promise<any>;
    remove(id: string): Promise<any>;
}
