import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  const profile = await prisma.masterProfile.create({
    data: {
      outletName: 'Pintu Utara',
      noWa: '082345678942',
      email: 'PintuUtara@example.com',
      image: 'mg.jpg', // Hanya string nama file/path/URL
      PPN: 11,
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