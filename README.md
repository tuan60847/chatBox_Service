# Team Chat API

Backend REST API cho ứng dụng làm việc nhóm: **team, nhắn tin, gọi audio/video**. Xây dựng với **NestJS + Prisma ORM + JWT Authentication**.

---

## Tech Stack

| Công nghệ | Version | Mục đích |
|-----------|---------|---------|
| NestJS | ^10 | Framework chính |
| Prisma | ^5 | ORM |
| MySQL | 8+ / 9 | Database |
| JWT (Passport) | ^10 | Authentication |
| Swagger | ^7 | API Documentation |
| class-validator | ^0.14 | DTO Validation |
| bcrypt | ^5 | Password hashing |
| Jest + Supertest | ^29 | Testing |

---

## Cấu trúc dự án (đề xuất)

```
├── prisma/
│   ├── schema.prisma          # 12 models, 11 enums
│   └── seed.ts                # Tạo tài khoản mặc định
├── src/
│   ├── main.ts
│   ├── app.module.ts
│   ├── prisma/                # Global Prisma module
│   ├── common/                # Shared decorators
│   ├── kernel/common/         # SearchRequest base class
│   ├── auth/
│   ├── user/
│   ├── team/                  # Team + TeamMember
│   ├── team-invite/
│   ├── conversation/          # Conversation + ConversationMember
│   ├── message/               # Message + MessageRead + MessageAttachment
│   └── call/                  # Call + CallParticipant + CallEvent
├── test/
├── docs/API.md
├── .env.example
└── README.md
```

Mỗi module gồm: `__test__/`, `controllers/`, `services/`, `dto/`, `{module}.module.ts`.

---

## Cài đặt & Khởi chạy

```bash
yarn install
cp .env.example .env
```

File `.env`:

```
DATABASE_URL="mysql://root:yourpassword@localhost:3306/teamchat"
JWT_SECRET="your-secret-key-min-32-chars"
JWT_EXPIRES_IN="7d"
PORT=3000
```

```bash
mysql -u root -p -e "CREATE DATABASE teamchat CHARACTER SET utf8mb4;"
yarn prisma generate
yarn prisma db push                     # development
# hoặc: yarn prisma migrate dev --name init
yarn prisma:seed
yarn start:dev
```

> ⚠️ Dùng **database mới**. Chạy `db push` lên database của schema cũ có thể làm mất bảng và dữ liệu.

Tài khoản seed (model `User` không có `email`):

| Field | Value |
|-------|-------|
| username | `admin` |
| fullName | `Administrator` |
| password | `adminadmin` (chỉ dùng khi dev, lưu dạng bcrypt hash) |

| URL | Mô tả |
|-----|-------|
| `http://localhost:3000` | API Base |
| `http://localhost:3000/docs` | Swagger UI |
| `http://localhost:3000/docs-json` | OpenAPI JSON |

---

## Authentication Flow

```
1. POST /auth/register  hoặc  yarn prisma:seed
2. POST /auth/login (username + password)  →  access_token
3. Header: Authorization: Bearer <token>
4. GET /auth/profile
```

---

## Database Schema

### Quan hệ (logic)

```
User ──< Team (ownerId)
Team ──< TeamMember >── User
Team ──< TeamInvite                  (inviterId, inviteeUserId → User)
Team ──0..1── Conversation           (teamId unique)

Conversation ──< ConversationMember >── User
Conversation ──< Message             (senderId → User, replyToId → Message)
Message ──< MessageRead >── User
Message ──< MessageAttachment

Conversation ──< Call                (callerId → User)
Call ──< CallParticipant >── User
Call ──< CallEvent                   (actorId → User)
```

### Models

| Model | Bảng | Khóa chính | Ghi chú |
|-------|------|-----------|---------|
| User | `users` | `id` Int | `username` unique |
| Team | `teams` | `id` Int | có `ownerId` |
| TeamMember | `team_members` | `teamId, userId` | role mặc định `MEMBER` |
| TeamInvite | `team_invites` | `id` BigInt | mời theo userId hoặc username; có `tokenHash`, `expiresAt` |
| Conversation | `conversations` | `id` BigInt | `PRIVATE` / `GROUP` / `TEAM` |
| ConversationMember | `conversation_members` | `conversationId, userId` | `lastReadAt`, `isMuted`, `isArchived` |
| Message | `messages` | `id` BigInt | reply, sửa, xóa mềm (`isDeleted`) |
| MessageRead | `message_reads` | `messageId, userId` | trạng thái đã đọc |
| MessageAttachment | `message_attachments` | `id` BigInt | ảnh, video, audio, file |
| Call | `calls` | `id` BigInt | `roomKey` unique |
| CallParticipant | `call_participants` | `callId, userId` | trạng thái từng người |
| CallEvent | `call_events` | `id` BigInt | lịch sử sự kiện cuộc gọi |

### Enums

| Enum | Giá trị |
|------|---------|
| TeamRole | OWNER, ADMIN, MEMBER |
| TeamInviteStatus | PENDING, ACCEPTED, REJECTED, EXPIRED, CANCELLED |
| ConversationType | PRIVATE, GROUP, TEAM |
| ConversationRole | ADMIN, MEMBER |
| MessageType | TEXT, ATTACHMENT, SYSTEM |
| AttachmentType | IMAGE, VIDEO, AUDIO, FILE |
| CallType | AUDIO, VIDEO |
| CallStatus | RINGING, ONGOING, ENDED, MISSED, REJECTED, CANCELLED |
| CallProvider | WEBRTC, LIVEKIT, MEDIASOUP |
| ParticipantStatus | INVITED, RINGING, ACCEPTED, DECLINED, JOINED, LEFT, MISSED |
| CallEventType | CALL_STARTED, CALL_ACCEPTED, CALL_REJECTED, CALL_JOINED, CALL_LEFT, CALL_ENDED, CALL_MISSED, CALL_CANCELLED |

### Lưu ý khi code

- **Không có `@relation`**: Prisma không `include` được quan hệ và không tạo foreign key. Service phải tự query, kiểm tra tồn tại và xóa dữ liệu liên quan (nên dùng `$transaction`).
- **BigInt**: `JSON.stringify` sẽ báo lỗi. Cần chuyển sang string trong response, và parse `BigInt` ở params.
- **Chat riêng**: schema không chặn việc tạo 2 conversation `PRIVATE` cho cùng một cặp user, service phải kiểm tra.
- **Phân quyền**: kiểm tra user là thành viên trước khi đọc/gửi tin nhắn hoặc tham gia cuộc gọi.

---

## API Endpoints (đề xuất)

| Module | Endpoint | Mô tả |
|--------|----------|-------|
| Auth | `POST /auth/register`, `POST /auth/login`, `GET /auth/profile` | Xác thực |
| User | `GET /user/search`, `PATCH /user/:id` | Tìm và cập nhật user |
| Team | `GET/POST /team`, `GET/PATCH/DELETE /team/:id` | Quản lý team |
| Team | `GET /team/:id/members`, `PATCH/DELETE /team/:id/members/:userId` | Thành viên, role |
| TeamInvite | `POST /team/:id/invites`, `POST /team-invite/:id/accept`, `POST /team-invite/:id/reject` | Lời mời |
| Conversation | `GET/POST /conversation`, `GET/PATCH /conversation/:id` | Cuộc trò chuyện |
| Message | `GET/POST /conversation/:id/messages` | Lịch sử, gửi tin |
| Message | `PATCH/DELETE /message/:id`, `POST /message/:id/read` | Sửa, xóa, đã đọc |
| Call | `POST /conversation/:id/calls`, `GET /call/:id` | Bắt đầu, xem cuộc gọi |
| Call | `POST /call/:id/join`, `POST /call/:id/leave`, `POST /call/:id/end` | Điều khiển cuộc gọi |

Danh sách dùng `page`, `limit` (mặc định 10, tối đa 100), `sort`, `sortBy`. Response:

```json
{ "data": [], "total": 0, "page": 1, "limit": 10, "totalPages": 0 }
```

---

## Testing

```bash
yarn test          # unit test
yarn test:cov      # coverage
yarn test:watch
yarn test:e2e      # cần DB đang chạy
```

---

## Prisma Commands

```bash
yarn prisma generate
yarn prisma db push
yarn prisma migrate dev
yarn prisma migrate deploy
yarn prisma studio
yarn prisma:seed
```