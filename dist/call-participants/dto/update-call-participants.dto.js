"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCallParticipantDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_call_participants_dto_1 = require("./create-call-participants.dto");
class UpdateCallParticipantDto extends (0, mapped_types_1.PartialType)(create_call_participants_dto_1.CreateCallParticipantDto) {
}
exports.UpdateCallParticipantDto = UpdateCallParticipantDto;
//# sourceMappingURL=update-call-participants.dto.js.map