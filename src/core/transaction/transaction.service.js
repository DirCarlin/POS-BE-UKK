import BaseService from "../../base/service.base.js";
import prisma from '../../config/prisma.db.js';
// import cartService from'../../core/cart/cart.service.js';    

class transactionService extends BaseService {
  constructor() {
    super(prisma);
  }

  findAll = async (query) => {
    const q = this.transformBrowseQuery(query);
    const data = await this.db.Transaction.findMany({
      ...q,
      include: {
        cartItems: true,
        customer: true,
      },
    });

    if (query.paginate) {
      const countData = await this.db.Transaction.count({ where: q.where });
      return this.paginate(data, countData, q);
    }
    return data;
  };

  findById = async (id) => {
    const data = await this.db.Transaction.findUnique({
      where: { id },
      include: {
        cartItems: true,
        customer: true,
      },
    });
    return data;
  };

  update = async (id, payload) => {
    const data = await this.db.Transaction.update({
      where: { id },
      data: payload,
    });
    return data;
  };

  delete = async (id) => {
    const data = await this.db.Transaction.delete({ where: { id } });
    return data;
  };

  bayar = async (payload) => {
    const {
      name,
      noWa,
      paymentMethod = 'CASH',
      cash,
      discount = 0,
      ppn = 0,
      description,
    } = payload;

    // 1. Ambil cart beserta semua item-nya
    const cart = await this.db.Cart.findFirst({
      include: { cartItems: { include: { product: true } } },
    });

    if (!cart || cart.cartItems.length === 0) {
      throw new Error('Cart kosong, tidak bisa checkout');
    }

    // 2. Cari atau buat customer baru berdasarkan noWa
    let customer = await this.db.Customer.findUnique({ where: { noWa } });
    if (!customer) {
      customer = await this.db.Customer.create({ data: { name, noWa } });
    }

    // 3. Hitung total belanja
    const subTotal = cart.cartItems.reduce(
      (sum, item) => sum + item.quantity * item.price,
      0
    );
    const total = subTotal - discount + ppn;
    const change = cash - total;
    if (change < 0) throw new Error('Uang tunai kurang');

    // 4. Buat transaksi
    const transaction = await this.db.Transaction.create({
      data: {
        description,
        discount,
        PPN: ppn,
        paymentMethod,
        cash,
        change,
        customerId: customer.id,
        cartId: cart.id,
      },
      include: {
        customer: true,
        cart: {
          include: {
            cartItems: {
              include: { product: { select: { id: true, name: true } } },
            },
          },
        },
      },
    });

    // 5. Kosongkan cart setelah checkout
    await this.db.CartItem.deleteMany({ where: { cartId: cart.id } });
    await this.db.Cart.update({
      where: { id: cart.id },
      data: { totalItem: 0, totalAmount: 0 },
    });

    return transaction;
  };

  checkout = async (userId) => {
    // Ambil semua item di cart
    const cartItems = await this.db.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });

    if (cartItems.length === 0) {
      throw new Error('Cart kosong, tidak bisa checkout');
    }

    // Hitung total
    const total = cartItems.reduce((sum, item) => {
      return sum + item.qty * item.product.price;
    }, 0);

    // Buat transaksi
    const transaction = await this.db.transaction.create({
      data: {
        userId,
        total,
        items: {
          create: cartItems.map((item) => ({
            productId: item.productId,
            qty: item.qty,
            subtotal: item.qty * item.product.price,
          })),
        },
      },
      include: { items: true },
    });

    // Hapus isi keranjang
    await this.db.cartItem.deleteMany({
      where: { userId },
    });

    return transaction;
  };

  // CheckoutService = async (userId, body) => {
  //   // Dapatkan semua item carthout
  //   const cartItems = await this.db.CartItem.findMany({
  //     where: { userId },
  //     include: {
  //       product: true,
  //     },
  //   });

  //     if (cartItems.length === 0) {
  //       throw new Error('Cart kosong, tidak bisa checkout');
  //     }

  //     const totalPrice = cartItems.reduce((total, item) => {
  //       return total + item.product.price * item.quantity;
  //     }, 0);

  //       // const discount = body.discount || 0;
  //       const finalPrice = totalPrice - discount;

  //       const transaction = await this.db.Transaction.create({
  //   data: {
  //     customerId: parseInt(body.customerId),
  //     userId: userId,
  //     paymentMethod: body.paymentMethod,
  //     cash: body.cash,
  //     // discount: discount,
  //     total: finalPrice,
  //     description: body.description || null,
  //     transactionDate: new Date(),

  //     // Simpan detail item transaksi
  //     cartItems: {
  //       create: cartItems.map((item) => ({
  //         productId: item.productId,
  //         quantity: item.quantity,
  //         price: item.product.price,
  //         subTotal: item.product.price * item.quantity,
  //       })),
  //     },
  //   },
  //   include: {
  //     transactionItem: true,
  //   },
  // // });

  // // Kurangi stok produk
  // for (const item of cartItems) {
  //   await this.db.Product.update({
  //     where: { id: item.productId },
  //     data: {
}


export default transactionService;