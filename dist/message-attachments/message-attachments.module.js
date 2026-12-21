"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageAttachmentsModule = void 0;
const common_1 = require("@nestjs/common");
const message_attachments_controller_1 = require("./controllers/message-attachments.controller");
const message_attachments_service_1 = require("./services/message-attachments.service");
let MessageAttachmentsModule = class MessageAttachmentsModule {
};
exports.MessageAttachmentsModule = MessageAttachmentsModule;
exports.MessageAttachmentsModule = MessageAttachmentsModule = __decorate([
    (0, common_1.Module)({
        controllers: [message_attachments_controller_1.MessageAttachmentsController],
        providers: [message_attachments_service_1.MessageAttachmentsService],
        exports: [message_attachments_service_1.MessageAttachmentsService],
    })
], MessageAttachmentsModule);
//# sourceMappingURL=message-attachments.module.js.map