import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallEventDto } from '../dto/create-call-events.dto';
import { UpdateCallEventDto } from '../dto/update-call-events.dto';
export declare class CallEventsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toBigInt;
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateCallEventDto): Promise<any>;
    update(id: string, dto: UpdateCallEventDto): Promise<any>;
    remove(id: string): Promise<any>;
}
