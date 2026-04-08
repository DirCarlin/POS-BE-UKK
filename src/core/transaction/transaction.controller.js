import BaseController from "../../base/controller.base.js";
import { NotFound } from "../../exceptions/catch.execption.js";
import transactionService from "./transaction.service.js";

class transactionController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new transactionService();
  }

  findAll = this.wrapper(async (req, res) => {
    const data = await this.#service.findAll(req.query);
    return this.ok(res, data, 'Banyak transaction berhasil didapatkan');
  });

  findById = this.wrapper(async (req, res) => {
    const data = await this.#service.findById(req.params.id);
    if (!data) throw new NotFound('transaction tidak ditemukan');

    return this.ok(res, data, 'transaction berhasil didapatkan');
  });

  create = this.wrapper(async (req, res) => {
    const data = await this.#service.create(req.body);
    return this.created(res, data, 'transaction berhasil dibuat');
  });

  update = this.wrapper(async (req, res) => {
    const data = await this.#service.update(req.params.id, req.body);
    return this.ok(res, data, 'transaction berhasil diperbarui');
  });

  delete = this.wrapper(async (req, res) => {
    const data = await this.#service.delete(req.params.id);
    return this.noContent(res, 'transaction berhasil dihapus');
  });

  bayar = this.wrapper(async (req, res) => {
    const data = await this.#service.bayar(req.body);
    return this.created(res, data, 'Transaksi berhasil dibuat');
  });

  // checkout = this.wrapper(async (req, res) => {
  //   const userId = req.user.id;
  //   const result = await this.#service.CheckoutService(userId, req.body);

  //   return this.ok(
  //     res,
  //     {
  //       message: 'Pembayaran berhasil',
  //       metode: req.body.paymentMethod || 'Cash',
  //       total: result.finalPrice,
  //       keterangan: req.body.description || null,
  //       transaksi: result.transaction,
  //     },
  //     'Checkout berhasil'
  //   );
  // });

  checkout = async (req, res, next) => {
    try {
      const userId = req.customer.id; // dari middleware auth
      const result = await service.checkout(userId);
      return Created(res, 'Checkout berhasil', result);
    } catch (err) {
      next(err);
    }
  };
}

export default transactionController;
