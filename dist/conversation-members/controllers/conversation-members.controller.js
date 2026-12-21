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
exports.ConversationMembersController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const jwt_auth_guard_1 = require("../../auth/guards/jwt-auth.guard");
const conversation_members_service_1 = require("../services/conversation-members.service");
const create_conversation_members_dto_1 = require("../dto/create-conversation-members.dto");
const update_conversation_members_dto_1 = require("../dto/update-conversation-members.dto");
let ConversationMembersController = class ConversationMembersController {
    constructor(service) {
        this.service = service;
    }
    create(dto) {
        return this.service.create(dto);
    }
    findAll() {
        return this.service.findAll();
    }
    findOne(conversationId, userId) {
        return this.service.findOne(conversationId, userId);
    }
    update(conversationId, userId, dto) {
        return this.service.update(conversationId, userId, dto);
    }
    remove(conversationId, userId) {
        return this.service.remove(conversationId, userId);
    }
};
exports.ConversationMembersController = ConversationMembersController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({ summary: 'Thêm mới' }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_conversation_members_dto_1.CreateConversationMemberDto]),
    __metadata("design:returntype", void 0)
], ConversationMembersController.prototype, "create", null);
__decorate([
    (0, common_1.Get)(),
    (0, swagger_1.ApiOperation)({ summary: 'Xem tất cả' }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", void 0)
], ConversationMembersController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':conversationId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Xem chi tiết một bản ghi' }),
    __param(0, (0, common_1.Param)('conversationId')),
    __param(1, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ConversationMembersController.prototype, "findOne", null);
__decorate([
    (0, common_1.Patch)(':conversationId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Cập nhật' }),
    __param(0, (0, common_1.Param)('conversationId')),
    __param(1, (0, common_1.Param)('userId')),
    __param(2, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, update_conversation_members_dto_1.UpdateConversationMemberDto]),
    __metadata("design:returntype", void 0)
], ConversationMembersController.prototype, "update", null);
__decorate([
    (0, common_1.Delete)(':conversationId/:userId'),
    (0, swagger_1.ApiOperation)({ summary: 'Xóa' }),
    __param(0, (0, common_1.Param)('conversationId')),
    __param(1, (0, common_1.Param)('userId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String]),
    __metadata("design:returntype", void 0)
], ConversationMembersController.prototype, "remove", null);
exports.ConversationMembersController = ConversationMembersController = __decorate([
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    (0, swagger_1.ApiTags)('ConversationMembers'),
    (0, common_1.Controller)('conversation-members'),
    __metadata("design:paramtypes", [conversation_members_service_1.ConversationMembersService])
], ConversationMembersController);
//# sourceMappingURL=conversation-members.controller.js.map