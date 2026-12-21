"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const call_events_service_1 = require("../services/call-events.service");
describe('CallEventsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [call_events_service_1.CallEventsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(call_events_service_1.CallEventsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=call-events.service.spec.js.map