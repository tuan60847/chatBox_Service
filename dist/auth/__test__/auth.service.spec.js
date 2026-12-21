"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const testing_1 = require("@nestjs/testing");
const bcrypt = require("bcrypt");
const prisma_service_1 = require("../../prisma/prisma.service");
const auth_service_1 = require("../services/auth.service");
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
    let service;
    let hashedPassword;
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
        const module = await testing_1.Test.createTestingModule({
            providers: [
                auth_service_1.AuthService,
                { provide: prisma_service_1.PrismaService, useValue: mockPrisma },
                { provide: jwt_1.JwtService, useValue: mockJwt },
            ],
        }).compile();
        service = module.get(auth_service_1.AuthService);
        jest.clearAllMocks();
        mockJwt.sign.mockReturnValue('mock-jwt-token');
    });
    it('được khởi tạo', () => {
        expect(service).toBeDefined();
    });
    it('đăng nhập bằng username và trả token cùng user không có password', async () => {
        const user = buildUser();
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
        expect(mockJwt.sign).toHaveBeenCalledWith(expect.objectContaining({ sub: 1, username: 'hoangToan' }));
    });
    it('từ chối khi tài khoản không tồn tại', async () => {
        mockPrisma.user.findFirst.mockResolvedValue(null);
        mockPrisma.user.findUnique.mockResolvedValue(null);
        await expect(service.login({ username: 'missing', password: '123456' })).rejects.toThrow(common_1.UnauthorizedException);
        expect(mockJwt.sign).not.toHaveBeenCalled();
    });
    it('từ chối khi mật khẩu sai', async () => {
        const user = buildUser();
        mockPrisma.user.findFirst.mockResolvedValue(user);
        mockPrisma.user.findUnique.mockResolvedValue(user);
        await expect(service.login({ username: 'hoangToan', password: 'wrong' })).rejects.toThrow(common_1.UnauthorizedException);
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
        await expect(service.getProfile(9999)).rejects.toThrow(common_1.UnauthorizedException);
    });
});
//# sourceMappingURL=auth.service.spec.js.map