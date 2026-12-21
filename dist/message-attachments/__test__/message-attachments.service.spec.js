"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const message_attachments_service_1 = require("../services/message-attachments.service");
describe('MessageAttachmentsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [message_attachments_service_1.MessageAttachmentsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(message_attachments_service_1.MessageAttachmentsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=message-attachments.service.spec.js.map