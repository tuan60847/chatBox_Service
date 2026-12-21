"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CallParticipantsModule = void 0;
const common_1 = require("@nestjs/common");
const call_participants_controller_1 = require("./controllers/call-participants.controller");
const call_participants_service_1 = require("./services/call-participants.service");
let CallParticipantsModule = class CallParticipantsModule {
};
exports.CallParticipantsModule = CallParticipantsModule;
exports.CallParticipantsModule = CallParticipantsModule = __decorate([
    (0, common_1.Module)({
        controllers: [call_participants_controller_1.CallParticipantsController],
        providers: [call_participants_service_1.CallParticipantsService],
        exports: [call_participants_service_1.CallParticipantsService],
    })
], CallParticipantsModule);
//# sourceMappingURL=call-participants.module.js.map