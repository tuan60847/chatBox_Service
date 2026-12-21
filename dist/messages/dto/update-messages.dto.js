"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMessageDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_messages_dto_1 = require("./create-messages.dto");
class UpdateMessageDto extends (0, mapped_types_1.PartialType)(create_messages_dto_1.CreateMessageDto) {
}
exports.UpdateMessageDto = UpdateMessageDto;
//# sourceMappingURL=update-messages.dto.js.map