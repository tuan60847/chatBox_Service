"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const message_reads_service_1 = require("../services/message-reads.service");
describe('MessageReadsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [message_reads_service_1.MessageReadsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(message_reads_service_1.MessageReadsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=message-reads.service.spec.js.map