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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TeamMembersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const team_members_service_1 = require("../services/team-members.service");
const create_team_members_dto_1 = require("../dto/create-team-members.dto");
const update_team_members_dto_1 = require("../dto/update-team-members.dto");
let TeamMembersController = class TeamMembersController {
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(teamId, userId) {
        return this.service.findOne(teamId, userId);
    }
    update(teamId, userId, dto) {
        return this.service.update(teamId, userId, dto);
    }
    remove(teamId, userId) {
        return this.service.remove(teamId, userId);
    }
};
exports.TeamMembersController = TeamMembersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Thêm mới' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_team_members_dto_1.CreateTeamMemberDto]),
    __metadata("design:returntype", void 0)
], TeamMembersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Xem tất cả' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], TeamMembersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':teamId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Xem chi tiết một bản ghi' }),
    __param(0, (0, common_1.Param)('teamId')),
    __param(1, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TeamMembersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':teamId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Cập nhật' }),
    __param(0, (0, common_1.Param)('teamId')),
    __param(1, (0, common_1.Param)('userId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_team_members_dto_1.UpdateTeamMemberDto]),
    __metadata("design:returntype", void 0)
], TeamMembersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':teamId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Xóa' }),
    __param(0, (0, common_1.Param)('teamId')),
    __param(1, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], TeamMembersController.prototype, "remove", null);
exports.TeamMembersController = TeamMembersController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiTags)('TeamMembers'),
    (0, common_1.Controller)('team-members'),
    __metadata("design:paramtypes", [team_members_service_1.TeamMembersService])
], TeamMembersController);
//# sourceMappingURL=team-members.controller.js.map