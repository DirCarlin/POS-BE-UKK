import BaseController from "../../base/controller.base.js";
import { NotFound } from "../../exceptions/catch.execption.js";
import cartService from "./cart.service.js";

class cartController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new cartService();
  }

  findAll = this.wrapper(async (req, res) => {
    const data = await this.#service.findAll(req.query);
    return this.ok(res, data, 'Banyak cart berhasil didapatkan');
  });

  findById = this.wrapper(async (req, res) => {
    const data = await this.#service.findById(req.params.id);
    if (!data) throw new NotFound('cart tidak ditemukan');

    return this.ok(res, data, 'cart berhasil didapatkan');
  });

  create = this.wrapper(async (req, res) => {
    const data = await this.#service.create(req.body);
    return this.created(res, data, 'cart berhasil dibuat');
  });

  update = this.wrapper(async (req, res) => {
    const data = await this.#service.update(req.params.id, req.body);
    return this.ok(res, data, 'cart berhasil diperbarui');
  });

  delete = this.wrapper(async (req, res) => {
    const data = await this.#service.delete(req.params.id);
    return this.noContent(res, 'cart berhasil dihapus');
  });

  checkout = this.wrapper(async (req, res) => {
    const cartId = parseInt(req.params.id); // Ambil cartId dari URL (misal: /checkout/1)
    const data = await this.#service.checkout(cartId);
    return this.ok( res, data, 'Checkout berhasil. Total item dan amount telah dihitung.'
    );
  });
}

export default cartController;
