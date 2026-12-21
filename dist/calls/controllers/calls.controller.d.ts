import { CallsService } from '../services/calls.service';
import { CreateCallDto } from '../dto/create-calls.dto';
import { UpdateCallDto } from '../dto/update-calls.dto';
export declare class CallsController {
    private readonly service;
    constructor(service: CallsService);
    create(dto: CreateCallDto): Promise<any>;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    update(id: string, dto: UpdateCallDto): Promise<any>;
    remove(id: string): Promise<any>;
}
