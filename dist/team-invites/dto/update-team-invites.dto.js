"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateTeamInviteDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_team_invites_dto_1 = require("./create-team-invites.dto");
class UpdateTeamInviteDto extends (0, mapped_types_1.PartialType)(create_team_invites_dto_1.CreateTeamInviteDto) {
}
exports.UpdateTeamInviteDto = UpdateTeamInviteDto;
//# sourceMappingURL=update-team-invites.dto.js.map