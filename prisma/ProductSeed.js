import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
 const product = await prisma.product.create({
    data: {
      name: 'Mie Alam',
      SKU: 'B001',
      description: 'Mie Alam, makan mie ditemani berbagai binatang yang ramah',
      price: 20000,
      stock: 20,
      categoryId: 1 // angka 1 harus diganti sama category.id ketika udah ada logic guys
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