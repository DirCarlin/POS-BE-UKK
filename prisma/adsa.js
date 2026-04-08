import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import bcrypt from 'bcrypt';    

const hashedPassword = await bcrypt.hash('admin123', 10);

async function main() {
  const kasir = await prisma.user.create({
    data: {
      name: 'Admin 1',
      email: 'admin1@example.com',
      noWA: '081234567849',
      password: hashedPassword,
      roleId: 3 // angka 11 harus diganti sama kasirRole.id, kalau udah ada logic guys
    },
  });
  console.log('✅ Seed berhasil.');
}

main()
  .catch((e) => {
    console.error('❌ Seed gagal:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });