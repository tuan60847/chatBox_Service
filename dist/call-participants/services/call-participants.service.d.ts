import { PrismaService } from '../../prisma/prisma.service';
import { CreateCallParticipantDto } from '../dto/create-call-participants.dto';
import { UpdateCallParticipantDto } from '../dto/update-call-participants.dto';
export declare class CallParticipantsService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(callId: string, userId: string): Promise<any>;
    create(dto: CreateCallParticipantDto): Promise<any>;
    update(callId: string, userId: string, dto: UpdateCallParticipantDto): Promise<any>;
    remove(callId: string, userId: string): Promise<any>;
}
