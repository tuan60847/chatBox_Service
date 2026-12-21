"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const prisma_module_1 = require("./prisma/prisma.module");
const auth_module_1 = require("./auth/auth.module");
const users_module_1 = require("./users/users.module");
const teams_module_1 = require("./teams/teams.module");
const team_members_module_1 = require("./team-members/team-members.module");
const team_invites_module_1 = require("./team-invites/team-invites.module");
const conversations_module_1 = require("./conversations/conversations.module");
const conversation_members_module_1 = require("./conversation-members/conversation-members.module");
const messages_module_1 = require("./messages/messages.module");
const message_reads_module_1 = require("./message-reads/message-reads.module");
const message_attachments_module_1 = require("./message-attachments/message-attachments.module");
const calls_module_1 = require("./calls/calls.module");
const call_participants_module_1 = require("./call-participants/call-participants.module");
const call_events_module_1 = require("./call-events/call-events.module");
const config_1 = require("@nestjs/config");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            prisma_module_1.PrismaModule,
            auth_module_1.AuthModule,
            users_module_1.UsersModule,
            teams_module_1.TeamsModule,
            team_members_module_1.TeamMembersModule,
            team_invites_module_1.TeamInvitesModule,
            conversations_module_1.ConversationsModule,
            conversation_members_module_1.ConversationMembersModule,
            messages_module_1.MessagesModule,
            message_reads_module_1.MessageReadsModule,
            message_attachments_module_1.MessageAttachmentsModule,
            calls_module_1.CallsModule,
            call_participants_module_1.CallParticipantsModule,
            call_events_module_1.CallEventsModule,
        ],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map