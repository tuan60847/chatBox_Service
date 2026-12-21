"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const prisma_service_1 = require("../../prisma/prisma.service");
const team_invites_service_1 = require("../services/team-invites.service");
describe('TeamInvitesService', () => {
    let service;
    beforeEach(async () => {
        const module = await testing_1.Test.createTestingModule({
            providers: [team_invites_service_1.TeamInvitesService, { provide: prisma_service_1.PrismaService, useValue: {} }],
        }).compile();
        service = module.get(team_invites_service_1.TeamInvitesService);
    });
    it('should be defined', () => {
        expect(service).toBeDefined();
    });
});
//# sourceMappingURL=team-invites.service.spec.js.map