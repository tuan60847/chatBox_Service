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
exports.CallEventsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let CallEventsService = class CallEventsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    toBigInt(value) {
        try {
            return BigInt(value);
        }
        catch {
            throw new common_1.BadRequestException('ID không hợp lệ');
        }
    }
    toPrismaData(data) {
        const result = { ...data };
        if (result.callId !== undefined && result.callId !== null) {
            result.callId = this.toBigInt(result.callId);
        }
        if (result.metadata !== undefined && result.metadata !== null && typeof result.metadata !== 'string') {
            result.metadata = JSON.stringify(result.metadata);
        }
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
        const rows = await this.prisma.callEvent.findMany({ orderBy: { id: 'desc' } });
        return this.serialize(rows);
    }
    async findOne(id) {
        const item = await this.prisma.callEvent.findUnique({ where: { id: this.toBigInt(id) } });
        if (!item)
            throw new common_1.NotFoundException('Không tìm thấy bản ghi');
        return this.serialize(item);
    }
    async create(dto) {
        const created = await this.prisma.callEvent.create({ data: this.toPrismaData(dto) });
        return this.serialize(created);
    }
    async update(id, dto) {
        await this.findOne(id);
        const updated = await this.prisma.callEvent.update({
            where: { id: this.toBigInt(id) },
            data: this.toPrismaData(dto),
        });
        return this.serialize(updated);
    }
    async remove(id) {
        await this.findOne(id);
        const deleted = await this.prisma.callEvent.delete({ where: { id: this.toBigInt(id) } });
        return this.serialize(deleted);
    }
};
exports.CallEventsService = CallEventsService;
exports.CallEventsService = CallEventsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], CallEventsService);
//# sourceMappingURL=call-events.service.js.map