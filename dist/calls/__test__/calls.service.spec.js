"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const calls_service_1 = require("../services/calls.service");
describe('CallsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [calls_service_1.CallsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(calls_service_1.CallsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=calls.service.spec.js.map