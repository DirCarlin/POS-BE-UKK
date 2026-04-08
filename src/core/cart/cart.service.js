// import BaseService from "../../base/service.base.js";
// import prisma from '../../config/prisma.db.js';


// class cartService extends BaseService {
//   constructor() {
//     super(prisma);
//   }

//   findAll = async (query) => {
//     const q = this.transformBrowseQuery(query);
//     const data = await this.db.Cart.findMany({ ...q });

//     if (query.paginate) {
//       const countData = await this.db.Cart.count({ where: q.where });
//       return this.paginate(data, countData, q);
//     }
//     return data;
//   };

//   findById = async (id) => {
//     const data = await this.db.Cart.findUnique({ where: { id } });
//     return data;
//   };

//   create = async (payload) => {
//     const data = await this.db.Cart.create({ data: payload });
//     return data;
//   };

//   // ✅ Update Product
//   // update = async (id, payload, file) => {
//   //   if (file && file.img && file.img.length > 0) {
//   //     payload.img = file.img[0].path; // simpan path file
//   //   }

//   //   // Validasi stok minimal 0
//   //   if (payload.stock && payload.stock < 0) {
//   //     throw new Error('Stock cannot be negative');
//   //   }

//   //   const data = await this.db.Product.update({
//   //     where: {
//   //       id: Number(id),
//   //       deletedAt: null,
//   //     },
//   //     data: payload,
//   //   });

//   //   const baseUrl = process.env.BASE_URL || 'http://localhost:3000/api/v1/';

//   //   return {
//   //     ...data,
//   //     imgUrl: data.img ? baseUrl + data.img : null,
//   //   };
//   // };

//   // cart.service.js

//   update = async (id, payload) => {
//     if (payload.quantity !== undefined) {
//       const cartItem = await this.db.CartItem.findUnique({
//         where: { id: Number(id) },
//         include: {
//           product: true,
//         },
//       });

//       if (!cartItem) {
//         throw new Error('Item cart tidak ditemukan');
//       }

//       const quantityDifference = payload.quantity - cartItem.quantity;

//       if (quantityDifference > 0) {
//         // Jika quantity bertambah, kurangi stok
//         if (cartItem.product.stock < quantityDifference) {
//           throw new Error('Stok produk tidak mencukupi');
//         }

//         await this.db.Product.update({
//           where: { id: cartItem.productId },
//           data: {
//             stock: {
//               decrement: quantityDifference,
//             },
//           },
//         });
//       } else if (quantityDifference < 0) {
//         // Jika quantity berkurang, tambahkan stok
//         await this.db.Product.update({
//           where: { id: cartItem.productId },
//           data: {
//             stock: {
//               increment: Math.abs(quantityDifference),
//             },
//           },
//         });
//       }
//     }

//     return await this.db.CartItem.update({
//       where: { id: Number(id) },
//       data: payload,
//     });
//   };

//   // ✅ Soft Delete Product
//   // delete = async (id) => {
//   //   return await this.db.Product.update({
//   //     where: { id: Number(id) },
//   //     data: {
//   //       deletedAt: new Date()
//   //     }
//   //   });
//   // };

//   // cart.service.js

//   // ... (kode sebelumnya tetap sama)
//   deleteQty = async (id) => {
//     // 1. Cari item cart
//     const cartItem = await this.db.CartItem.findUnique({
//       where: { id: Number(id) },
//     });

//     if (!cartItem) {
//       throw new Error('Item tidak ditemukan di cart');
//     }

//     // 2. Kurangi quantity
//     if (cartItem.quantity > 1) {
//       // Jika quantity > 1, kurangi 1
//       return await this.db.CartItem.update({
//         where: { id: Number(id) },
//         data: { quantity: cartItem.quantity - 1 },
//       });
//     } else {
//       // Jika quantity = 1, hapus item
//       return await this.db.CartItem.deleQty({
//         where: { id: Number(id) },
//       });
//     }
//   };

//   // Di dalam class cartService
//   checkout = async (cartId) => {
//     // 1. Dapatkan semua item di cart berdasarkan cartId
//     const cartItems = await this.db.CartItem.findMany({
//       where: { cartId },
//       include: {
//         product: true, // Include data produk untuk mendapatkan harga
//       },
//     });

//     if (cartItems.length === 0) {
//       throw new Error('Cart kosong, tidak bisa checkout');
//     }

//     // 2. Hitung total item dan total amount
//     let totalItem = 0;
//     let totalAmount = 0;

//     cartItems.forEach((item) => {
//       totalItem += item.quantity;
//       totalAmount += item.quantity * item.product.price;
//     });

//     // 3. Update cart dengan total item dan amount (opsional)
//     const updatedCart = await this.db.Cart.update({
//       where: { id: cartId },
//       data: {
//         totalItem,
//         totalAmount,
//       },
//     });

//     // 4. Kembalikan data hasil checkout
//     return {
//       cartId,
//       totalItem,
//       totalAmount,
//       items: cartItems.map((item) => ({
//         productId: item.productId,
//         quantity: item.quantity,
//         price: item.product.price,
//       })),
//     };
//   };
// }

// export default cartService;  

import BaseService from "../../base/service.base.js";
import prisma from '../../config/prisma.db.js';


class cartService extends BaseService {
  constructor() {
    super(prisma);
  }

  findAll = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.Cart.findMany({ ...q });

    if (query.paginate) {
      const countData = await this.db.Cart.count({ where: q.where });
      return this.paginate(data, countData, q);
    }
    return data;
  };

  findById = async (id) => {
    const data = await this.db.Cart.findUnique({ where: { id } });
    return data;
  };

  create = async (payload) => {
    const data = await this.db.Cart.create({ data: payload });
    return data;
  };

  update = async (id, payload) => {
    const data = await this.db.Cart.update({ where: { id }, data: payload });
    return data;
  };

  delete = async (id) => {
    const data = await this.db.Cart.delete({ where: { id } });
    return data;
  };

  // Di dalam class cartService
  checkout = async (cartId) => {
    // 1. Dapatkan semua item di cart berdasarkan cartId
    const cartItems = await this.db.CartItem.findMany({
      where: { cartId },
      include: {
        product: true, // Include data produk untuk mendapatkan harga
      },
    });

    if (cartItems.length === 0) {
      throw new Error('Cart kosong, tidak bisa checkout');
    }

    // 2. Hitung total item dan total amount
    let totalItem = 0;
    let totalAmount = 0;

    cartItems.forEach((item) => {
      totalItem += item.quantity;
      totalAmount += item.quantity * item.product.price;
    });

    // 3. Update cart dengan total item dan amount (opsional)
    const updatedCart = await this.db.Cart.update({
      where: { id: cartId },
      data: {
        totalItem,
        totalAmount,
      },
    });

    // 4. Kembalikan data hasil checkout
    return {
      cartId,
      totalItem,
      totalAmount,
      items: cartItems.map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.product.price,
      })),
    };
  };
}

export default cartService;  