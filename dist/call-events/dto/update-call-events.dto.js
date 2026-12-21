"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateCallEventDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_call_events_dto_1 = require("./create-call-events.dto");
class UpdateCallEventDto extends (0, mapped_types_1.PartialType)(create_call_events_dto_1.CreateCallEventDto) {
}
exports.UpdateCallEventDto = UpdateCallEventDto;
//# sourceMappingURL=update-call-events.dto.js.map