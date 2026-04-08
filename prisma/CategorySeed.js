import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
      const category = await prisma.category.create({
    data: {
      name: 'Snack',
      description: 'Kategori snack',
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