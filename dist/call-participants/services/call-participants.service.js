"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CallParticipantsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CallParticipantsService = class CallParticipantsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    toPrismaData(data) {
        const result = { ...data };
        if (result.callId !== undefined && result.callId !== null)
            result.callId = BigInt(result.callId);
        return result;
    }
    serialize(value) {
        if (typeof value === 'bigint')
            return value.toString();
        if (Array.isArray(value))
            return value.map((item) => this.serialize(item));
        if (value && typeof value === 'object' && !(value instanceof Date)) {
            return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, this.serialize(item)]));
        }
        return value;
    }
    async findAll() {
        const rows = await this.prisma.callParticipant.findMany();
        return this.serialize(rows);
    }
    async findOne(callId, userId) {
        const item = await this.prisma.callParticipant.findUnique({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } } });
        if (!item)
            throw new common_1.NotFoundException('Không tìm thấy bản ghi');
        return this.serialize(item);
    }
    async create(dto) {
        const created = await this.prisma.callParticipant.create({ data: this.toPrismaData(dto) });
        return this.serialize(created);
    }
    async update(callId, userId, dto) {
        await this.findOne(callId, userId);
        const updated = await this.prisma.callParticipant.update({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } }, data: this.toPrismaData(dto) });
        return this.serialize(updated);
    }
    async remove(callId, userId) {
        await this.findOne(callId, userId);
        const deleted = await this.prisma.callParticipant.delete({ where: { callId_userId: { callId: BigInt(callId), userId: Number(userId) } } });
        return this.serialize(deleted);
    }
};
exports.CallParticipantsService = CallParticipantsService;
exports.CallParticipantsService = CallParticipantsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CallParticipantsService);
//# sourceMappingURL=call-participants.service.js.map