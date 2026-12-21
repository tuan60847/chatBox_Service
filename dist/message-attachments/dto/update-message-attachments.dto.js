"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateMessageAttachmentDto = void 0;
const mapped_types_1 = require("@nestjs/mapped-types");
const create_message_attachments_dto_1 = require("./create-message-attachments.dto");
class UpdateMessageAttachmentDto extends (0, mapped_types_1.PartialType)(create_message_attachments_dto_1.CreateMessageAttachmentDto) {
}
exports.UpdateMessageAttachmentDto = UpdateMessageAttachmentDto;
//# sourceMappingURL=update-message-attachments.dto.js.map