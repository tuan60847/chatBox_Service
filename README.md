# ChatApp Backend

<p align="center">
  <img src="https://nestjs.com/img/logo-small.svg" width="100" alt="NestJS Logo" />
</p>

<p align="center">
  A real-time messaging backend built with NestJS, TypeScript, MySQL, and Prisma.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-Framework-E0234E?logo=nestjs" alt="NestJS" />
  <img src="https://img.shields.io/badge/TypeScript-Language-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql" alt="MySQL" />
  <img src="https://img.shields.io/badge/Prisma-ORM-2D3748?logo=prisma" alt="Prisma" />
  <img src="https://img.shields.io/badge/Socket.IO-Realtime-010101?logo=socket.io" alt="Socket.IO" />
</p>

## Description

ChatApp Backend is the server-side application for a modern messaging platform developed with NestJS. It provides APIs and real-time communication services for a Flutter-based mobile application.

The system is designed to support personal messaging, group conversations, team collaboration, multimedia sharing, and audio and video calls.

The backend uses MySQL for data storage and Prisma ORM for database management. Socket.IO handles real-time messaging and communication events, while Cloudinary provides media file storage. WebRTC is used for audio and video communication.

## Main Features

- **Authentication:** User registration, login, and secure password hashing.
- **User Management:** Manage user accounts and user information.
- **Personal Chat:** One-to-one conversations between users.
- **Group Chat:** Create and manage group conversations.
- **Team Management:** Create teams, invite members, and manage team membership.
- **Messaging:** Send, edit, delete, and reply to messages.
- **Read Receipts:** Track message read status.
- **File Sharing:** Share images, videos, audio, and documents.
- **Real-time Communication:** Instant messaging using Socket.IO.
- **Audio and Video Calls:** Support individual and group calls.
- **Media Storage:** Upload and manage multimedia files using Cloudinary.

## Technology Stack

| Technology | Purpose |
|---|---|
| NestJS | Backend framework |
| TypeScript | Programming language |
| MySQL | Relational database |
| Prisma ORM | Database access and management |
| JWT | Authentication |
| bcrypt | Password hashing |
| Socket.IO | Real-time communication |
| Cloudinary | Media storage |
| WebRTC | Audio and video communication |
| Yarn | Package management |

## Project Structure

```text
ChatAppService/
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
│
├── src/
│   ├── auth/
│   ├── users/
│   ├── teams/
│   ├── conversations/
│   ├── messages/
│   ├── uploads/
│   ├── calls/
│   ├── notifications/
│   ├── prisma/
│   ├── chat/
│   ├── app.module.ts
│   └── main.ts
│
├── .env
├── .env.example
├── package.json
├── yarn.lock
└── README.md
```

## Database

The application uses MySQL with Prisma ORM.

The database contains the following main models:

- User
- Team
- TeamMember
- TeamInvite
- Conversation
- ConversationMember
- Message
- MessageRead
- MessageAttachment
- Call
- CallParticipant
- CallEvent

## Project Setup

### 1. Requirements

Make sure the following tools are installed:

- Node.js 20 or later
- Yarn 1.x
- MySQL
- Git

### 2. Clone the Repository

```bash
git clone YOUR_REPOSITORY_URL
cd ChatAppService
```

### 3. Install Dependencies

```bash
yarn install
```

### 4. Configure Environment Variables

Create your `.env` file:

```bash
cp .env.example .env
```

Configure the database connection:

```env
DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/chat_app"

SEED_ADMIN_PASSWORD="YourSecurePassword"
```

Update the database credentials according to your MySQL configuration.

### 5. Initialize Prisma

Generate Prisma Client:

```bash
yarn prisma generate
```

If the MySQL tables have already been created, synchronize the Prisma schema with the existing database when necessary:

```bash
yarn prisma db pull
```

### 6. Seed Initial Data

Run the seed script to create the default administrator account:

```bash
yarn prisma db seed
```

Development default account:

```text
Username: admin
Password: Admin@123
```

Change the default password before using the application in production.

## Running the Application

```bash
# Development
yarn start

# Watch mode
yarn start:dev

# Production build
yarn build

# Production mode
yarn start:prod
```

## Testing

```bash
# Unit tests
yarn test

# Watch mode
yarn test:watch

# End-to-end tests
yarn test:e2e

# Test coverage
yarn test:cov
```

## Real-time Communication

ChatApp uses Socket.IO to support real-time messaging and communication events.

WebRTC provides the foundation for audio and video calls. For group calling and scalable media communication, LiveKit or Mediasoup can be integrated.

## Media Storage

Cloudinary is used to store uploaded images, videos, audio recordings, and documents.

MySQL stores file metadata and Cloudinary URLs instead of storing binary files directly in the database.

## Deployment

The application can be deployed to a Node.js-compatible hosting environment.

Before deployment:

- Configure production environment variables.
- Set a strong administrator password.
- Configure the production MySQL database.
- Generate Prisma Client.
- Build the application.
- Configure secure media storage credentials.
- Use HTTPS for production communication.

## Future Improvements

- Push notifications.
- Online and offline user status.
- Message reactions.
- Message search.
- Voice messages.
- Advanced group permissions.
- Scalable group video calling.
- Improved security and performance.

## License

This project is developed for educational and application development purposes.
