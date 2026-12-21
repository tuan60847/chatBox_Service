"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const messages_service_1 = require("../services/messages.service");
describe('MessagesService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [messages_service_1.MessagesService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(messages_service_1.MessagesService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=messages.service.spec.js.map