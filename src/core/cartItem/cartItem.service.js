import BaseService from '../../base/service.base.js';
import prisma from '../../config/prisma.db.js';

// import TransactionService from '../transaction/transaction.service.js';

class productService extends BaseService {
  constructor() {
    super(prisma);
    // this.transactionService = new TransactionService();
  }

  // async #initializeTransactionService() {
  //   if (!this.transactionService) {
  //     const module = await import('../transaction/transaction.service.js');
  //     this.transactionService = new module.default();
  //   }
  // }

  findAll = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.CartItem.findMany({
      ...q,
    });

    return data;
  };
  // ✅ Get Product by ID
  findById = async (id) => {
    const product = await this.db.Product.findUnique({
      where: {
        id: Number(id),

      }
    });
    if (!product) return null;
    return {
      ...product,
      imgUrl: product.img ? + product.img : null,
    };
  };

 
  // ✅ Create Product with optional image
  create = async (payload) => {
    // 1. Cari produk terkait
    const product = await this.db.product.findFirst({
      where: { id: payload.productId },
    });

    const cart = await this.db.cartItem.findFirst({
      where: { id: payload.cartId },
    });

    if (!cart) throw new Error('Cart tidak ditemukan');

    if (!product) {
      throw new Error('Produk tidak ditemukan');
    }

    // 2. Buat cart item
    const cartItem = await this.db.CartItem.create({
      data: {
        productId: payload.productId,
        quantity: payload.quantity,
        cartId: payload.cartId,
        // name: product.name, // Gunakan nama dari produk
        price: product.price // Gunakan harga dari produk
      },
    });

    return cartItem;
  };

  update = async (id, payload) => {
    if (payload.quantity !== undefined) {
      const cartItem = await this.db.CartItem.findUnique({
        where: { id: Number(id) },
        include: {
          product: true,
        },
      });

      if (!cartItem) {
        throw new Error('Item cart tidak ditemukan');
      }

      const quantityDifference = payload.quantity - cartItem.quantity;

      if (quantityDifference > 0) {
        // Jika quantity bertambah, kurangi stok
        if (cartItem.product.stock < quantityDifference) {
          throw new Error('Stok produk tidak mencukupi');
        }

        await this.db.product.update({
          where: { id: cartItem.productId },
          data: {
            stock: {
              decrement: quantityDifference,
            },
          },
        });
      } else if (quantityDifference < 0) {
        // Jika quantity berkurang, tambahkan stok
        await this.db.Product.update({
          where: { id: cartItem.productId },
          data: {
            stock: {
              increment: Math.abs(quantityDifference),
            },
          },
        });
      }
    }

    return await this.db.CartItem.update({
      where: { id: Number(id) },
      data: payload,
    });
  };

  deleteQty = async (id) => {
    // 1. Cari item cart
    const cartItem = await this.db.CartItem.findUnique({
      where: { id: Number(id) },
    });

    if (!cartItem) {
      throw new Error('Item tidak ditemukan di cart');
    }

    // 2. Kurangi quantity
    if (cartItem.quantity > 1) {
      // Jika quantity > 1, kurangi 1
      return await this.db.CartItem.update({
        where: { id: Number(id) },
        data: { quantity: cartItem.quantity - 1 },
      });
    } else {
      // Jika quantity = 1, hapus item
      return await this.db.CartItem.deleQty({
        where: { id: Number(id) },
      });
    }
  };

  // Di dalam class productService tambahkan method berikut:

  checkout = async (customerId, paymentData) => {
    // Dapatkan semua item cart
    const cartItems = await this.db.CartItem.findMany({
      include: {
        product: true
      }
    });

    console.log('Cart items:', JSON.stringify(cartItems, null, 2));
    console.log('Payment data:', JSON.stringify(paymentData, null, 2));

    if (cartItems.length === 0) {
      throw new Error('Cart kosong, tidak bisa checkout');
    }

    // Pindahkan ke transaksi
    const transactionService = new transactionService();
    const transaction = await this.transactionService.createFromCart(cartItems, customerId, paymentData);


    // Kosongkan cart
    await this.clearCart();

    return transaction;
  };


  delete = async (id) => {
    // 1. Dapatkan item cart yang akan dihapus
    const cartItem = await this.db.CartItem.findUnique({
      where: { id: Number(id) },
      include: {
        product: true,
      },
    });

    //   if (!cartItem) {
    //     throw new Error('Item cart tidak ditemukan');
    //   }

    //   // 2. Kurangi stok produk
    //   await this.db.Product.update({
    //     where: { id: cartItem.productId },
    //     data: {
    //       stock: {
    //         increment: cartItem.quantity, // Mengembalikan stok yang sebelumnya dikurangi
    //       },
    //     },
    //   });

    //   // 3. Hapus item cart
    //   return await this.db.CartItem.delete({
    //     where: { id: Number(id) },
    //   });
    // };

    // ... (kode setelahnya tetap sama)

    // ✅ Hard Delete Product (optional)
    hardDelete = async (id) => {
      return await this.db.Product.delete({
        where: { id: Number(id) },
      });
    };

    // ✅ Restore Soft Deleted Product
    // restore = async (id) => {
    //   return await this.db.Product.update({
    //     where: { id: Number(id) },
    //     data: {
    //       deletedAt: null,
    //     },
    //   });
    // };

    // cart.service.js

    clearCart = async () => {
      // Dapatkan semua item cart
      const cartItems = await this.db.CartItem.findMany({
        include: {
          product: true,
        },
      });

      // Kembalikan semua stok produk
      for (const item of cartItems) {
        await this.db.Product.update({
          where: { id: item.productId },
          data: {
            stock: {
              increment: item.quantity,
            },
          },
        });
      }

      // Hapus semua item cart
      return await this.db.CartItem.deleteMany();
    };

    addProductToCart = async (productId, quantity = 1) => {
      const product = await this.db.Product.findUnique({
        where: { id: productId },
      });

      if (!product) throw new Error('Produk tidak ditemukan');
      if (product.stock < quantity)
        throw new Error('Stok produk tidak mencukupi');

      // Kurangi stok produk
      await this.db.Product.update({
        where: { id: productId },
        data: {
          stock: {
            decrement: quantity,
          },
        },
      });

      const existingItem = await this.db.CartItem.findFirst({
        where: { productId, cartId },
      });

      if (existingItem) {
        return await this.db.CartItem.update({
          where: { id: existingItem.id },
          data: {
            quantity: existingItem.quantity + quantity,
          },
        });
      }

      return await this.db.CartItem.create({
        data: {
          productId,
          quantity,
          cartId,
          // name: product.name,
          price: product.price,
        },
      });
    };
  };
}

export default productService;
