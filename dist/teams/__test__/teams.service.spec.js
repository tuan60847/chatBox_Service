"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const teams_service_1 = require("../services/teams.service");
describe('TeamsService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [teams_service_1.TeamsService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(teams_service_1.TeamsService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=teams.service.spec.js.map