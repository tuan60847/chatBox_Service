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
exports.TeamMembersService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let TeamMembersService = class TeamMembersService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    toPrismaData(data) {
        const result = { ...data };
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
        const rows = await this.prisma.teamMember.findMany();
        return this.serialize(rows);
    }
    async findOne(teamId, userId) {
        const item = await this.prisma.teamMember.findUnique({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } } });
        if (!item)
            throw new common_1.NotFoundException('Không tìm thấy bản ghi');
        return this.serialize(item);
    }
    async create(dto) {
        const created = await this.prisma.teamMember.create({ data: this.toPrismaData(dto) });
        return this.serialize(created);
    }
    async update(teamId, userId, dto) {
        await this.findOne(teamId, userId);
        const updated = await this.prisma.teamMember.update({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } }, data: this.toPrismaData(dto) });
        return this.serialize(updated);
    }
    async remove(teamId, userId) {
        await this.findOne(teamId, userId);
        const deleted = await this.prisma.teamMember.delete({ where: { teamId_userId: { teamId: Number(teamId), userId: Number(userId) } } });
        return this.serialize(deleted);
    }
};
exports.TeamMembersService = TeamMembersService;
exports.TeamMembersService = TeamMembersService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], TeamMembersService);
//# sourceMappingURL=team-members.service.js.map