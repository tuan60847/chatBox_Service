import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallDto } from '../dto/create-calls.dto';
import { UpdateCallDto } from '../dto/update-calls.dto';
export declare class CallsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateCallDto): Promise<any>;
    update(id: string, dto: UpdateCallDto): Promise<any>;
    remove(id: string): Promise<any>;
}
