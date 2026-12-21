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
exports.MessageAttachmentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let MessageAttachmentsService = class MessageAttachmentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    toPrismaData(data) {
        const result = { ...data };
        if (result.messageId !== undefined && result.messageId !== null)
            result.messageId = BigInt(result.messageId);
        if (result.fileSize !== undefined && result.fileSize !== null)
            result.fileSize = BigInt(result.fileSize);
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
        const rows = await this.prisma.messageAttachment.findMany();
        return this.serialize(rows);
    }
    async findOne(id) {
        const item = await this.prisma.messageAttachment.findUnique({ where: { id: BigInt(id) } });
        if (!item)
            throw new common_1.NotFoundException('Không tìm thấy bản ghi');
        return this.serialize(item);
    }
    async create(dto) {
        const created = await this.prisma.messageAttachment.create({ data: this.toPrismaData(dto) });
        return this.serialize(created);
    }
    async update(id, dto) {
        await this.findOne(id);
        const updated = await this.prisma.messageAttachment.update({ where: { id: BigInt(id) }, data: this.toPrismaData(dto) });
        return this.serialize(updated);
    }
    async remove(id) {
        await this.findOne(id);
        const deleted = await this.prisma.messageAttachment.delete({ where: { id: BigInt(id) } });
        return this.serialize(deleted);
    }
};
exports.MessageAttachmentsService = MessageAttachmentsService;
exports.MessageAttachmentsService = MessageAttachmentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], MessageAttachmentsService);
//# sourceMappingURL=message-attachments.service.js.map