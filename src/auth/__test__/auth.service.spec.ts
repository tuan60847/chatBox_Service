import { UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Test, TestingModule } from '@nestjs/testing';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../../prisma/prisma.service';
import { AuthService } from '../services/auth.service';

const mockPrisma = {
    user: {
        findFirst: jest.fn(),
        findUnique: jest.fn(),
    },
};

const mockJwt = {
    sign: jest.fn().mockReturnValue('mock-jwt-token'),
};

describe('AuthService', () => {
    let service: AuthService;
    let hashedPassword: string;

    const buildUser = () => ({
        id: 1,
        username: 'hoangToan',
        fullName: 'Hoàng Toàn',
        password: hashedPassword,
        createdAt: new Date(),
        updatedAt: new Date(),
    });

    beforeAll(async () => {
        hashedPassword = await bcrypt.hash('123456', 4);
    });

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                AuthService,
                { provide: PrismaService, useValue: mockPrisma },
                { provide: JwtService, useValue: mockJwt },
            ],
        }).compile();

        service = module.get(AuthService);
        jest.clearAllMocks();
        mockJwt.sign.mockReturnValue('mock-jwt-token');
    });

    it('được khởi tạo', () => {
        expect(service).toBeDefined();
    });

    it('đăng nhập bằng username và trả token cùng user không có password', async () => {
        const user = buildUser();
        // Mock cả hai để chạy được dù service dùng findFirst hay findUnique
        mockPrisma.user.findFirst.mockResolvedValue(user);
        mockPrisma.user.findUnique.mockResolvedValue(user);

        const result = await service.login({
            username: 'hoangToan',
            password: '123456',
        });

        expect(result.access_token).toBe('mock-jwt-token');
        expect(result.user).not.toHaveProperty('password');
        expect(result.user).toMatchObject({
            id: 1,
            username: 'hoangToan',
            fullName: 'Hoàng Toàn',
        });
        expect(mockJwt.sign).toHaveBeenCalledWith(
            expect.objectContaining({ sub: 1, username: 'hoangToan' }),
        );
    });

    it('từ chối khi tài khoản không tồn tại', async () => {
        mockPrisma.user.findFirst.mockResolvedValue(null);
        mockPrisma.user.findUnique.mockResolvedValue(null);

        await expect(
            service.login({ username: 'missing', password: '123456' }),
        ).rejects.toThrow(UnauthorizedException);
        expect(mockJwt.sign).not.toHaveBeenCalled();
    });

    it('từ chối khi mật khẩu sai', async () => {
        const user = buildUser();
        mockPrisma.user.findFirst.mockResolvedValue(user);
        mockPrisma.user.findUnique.mockResolvedValue(user);

        await expect(
            service.login({ username: 'hoangToan', password: 'wrong' }),
        ).rejects.toThrow(UnauthorizedException);
        expect(mockJwt.sign).not.toHaveBeenCalled();
    });

    it('trả profile không có password', async () => {
        mockPrisma.user.findUnique.mockResolvedValue(buildUser());

        const result = await service.getProfile(1);

        expect(result).not.toHaveProperty('password');
        expect(result.id).toBe(1);
        expect(result.fullName).toBe('Hoàng Toàn');
    });

    it('từ chối profile khi user không tồn tại', async () => {
        mockPrisma.user.findUnique.mockResolvedValue(null);

        await expect(service.getProfile(9999)).rejects.toThrow(
            UnauthorizedException,
        );
    });
});