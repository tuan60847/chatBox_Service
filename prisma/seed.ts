import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const DEFAULT_PASSWORD = 'Admin@123';

const SEED_USERS = [
  { username: 'hoangToan', fullName: 'Hoàng Toàn' },
  { username: 'hoangTuan', fullName: 'Hoàng Tuấn' },
];

async function main() {
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(DEFAULT_PASSWORD, salt);

  for (const user of SEED_USERS) {
    const existingUser = await prisma.user.findFirst({
      where: { username: user.username },
    });

    if (existingUser) {
      console.log(`${user.username} đã tồn tại, bỏ qua...`);
      continue;
    }

    const created = await prisma.user.create({
      data: {
        username: user.username,
        fullName: user.fullName,
        password: hashedPassword,
      },
    });

    console.log(`✅ Đã tạo user: ${created.username} / ${created.fullName}`);
  }

  console.log(`🔑 Mật khẩu mặc định: ${DEFAULT_PASSWORD}`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });