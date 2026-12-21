"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMessageReadDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_message_reads_dto_1 = require("./create-message-reads.dto");
class UpdateMessageReadDto extends (0, mapped_types_1.PartialType)(create_message_reads_dto_1.CreateMessageReadDto) {
}
exports.UpdateMessageReadDto = UpdateMessageReadDto;
//# sourceMappingURL=update-message-reads.dto.js.map