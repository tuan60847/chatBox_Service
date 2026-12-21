import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../../prisma/prisma.service';
import { LoginDto } from '../dto/login.dto';
export declare class AuthService {
    private prisma;
    private jwt;
    constructor(prisma: PrismaService, jwt: JwtService);
    login(dto: LoginDto): Promise<{
        access_token: string;
        user: {
            id: number;
            username: string;
            fullName: string;
        };
    }>;
    getProfile(userId: number): Promise<{
        username: string;
        fullName: string;
        id: number;
        createdAt: Date | null;
        updatedAt: Date | null;
    }>;
}
