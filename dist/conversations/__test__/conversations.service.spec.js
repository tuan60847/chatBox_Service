"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const conversations_service_1 = require("../services/conversations.service");
describe('ConversationsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [conversations_service_1.ConversationsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(conversations_service_1.ConversationsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=conversations.service.spec.js.map