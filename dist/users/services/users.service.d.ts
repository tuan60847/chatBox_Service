import { PrismaService } from '../../prisma/prisma.service';
import { CreateUserDto } from '../dto/create-users.dto';
import { UpdateUserDto } from '../dto/update-users.dto';
export declare class UsersService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    private toPrismaData;
    private serialize;
    findAll(): Promise<any>;
    findOne(id: string): Promise<any>;
    create(dto: CreateUserDto): Promise<any>;
    update(id: string, dto: UpdateUserDto): Promise<any>;
    remove(id: string): Promise<any>;
}
