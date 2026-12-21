"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const call_participants_service_1 = require("../services/call-participants.service");
describe('CallParticipantsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [call_participants_service_1.CallParticipantsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(call_participants_service_1.CallParticipantsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=call-participants.service.spec.js.map