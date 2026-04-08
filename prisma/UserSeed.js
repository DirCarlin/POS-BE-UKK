import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
import bcrypt from 'bcrypt';    

const hashedPassword = await bcrypt.hash('kevin123', 10);

async function main() {
  const kasir = await prisma.user.create({
    data: {
      name: 'Kevin',
      email: 'kevinalfarizi428@gmail.com',
      noWa: '0895606175943',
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