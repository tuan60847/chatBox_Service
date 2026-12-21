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
exports.CreateCallDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const class_transformer_1 = require("class-transformer");
const client_1 = require("@prisma/client");
class CreateCallDto {
}
exports.CreateCallDto = CreateCallDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'conversationId' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCallDto.prototype, "conversationId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'callerId' }),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateCallDto.prototype, "callerId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'type' }),
    (0, class_validator_1.IsEnum)(client_1.CallType),
    __metadata("design:type", String)
], CreateCallDto.prototype, "type", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'status' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.CallStatus),
    __metadata("design:type", String)
], CreateCallDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'provider' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.CallProvider),
    __metadata("design:type", String)
], CreateCallDto.prototype, "provider", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'roomKey' }),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCallDto.prototype, "roomKey", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'providerRoomId' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    __metadata("design:type", String)
], CreateCallDto.prototype, "providerRoomId", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'answeredAt' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateCallDto.prototype, "answeredAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'endedAt' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateCallDto.prototype, "endedAt", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ description: 'durationSeconds' }),
    (0, class_validator_1.IsOptional)(),
    (0, class_transformer_1.Type)(() => Number),
    (0, class_validator_1.IsInt)(),
    __metadata("design:type", Number)
], CreateCallDto.prototype, "durationSeconds", void 0);
//# sourceMappingURL=create-calls.dto.js.map