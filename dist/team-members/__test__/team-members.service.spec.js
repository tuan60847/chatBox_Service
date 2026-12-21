"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const team_members_service_1 = require("../services/team-members.service");
describe('TeamMembersService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [team_members_service_1.TeamMembersService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(team_members_service_1.TeamMembersService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=team-members.service.spec.js.map