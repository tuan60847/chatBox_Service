"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const conversation_members_service_1 = require("../services/conversation-members.service");
describe('ConversationMembersService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [conversation_members_service_1.ConversationMembersService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(conversation_members_service_1.ConversationMembersService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=conversation-members.service.spec.js.map