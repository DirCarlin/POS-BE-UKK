import BaseController from '../../base/controller.base.js';
import { NotFound } from '../../exceptions/catch.execption.js';
import cartService from './cartItem.service.js';

class cartController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new cartService();
  }

  addByProductId = this.wrapper(async (req, res) => {
    const productId = parseInt(req.params.id);
    const quantity = parseInt(req.body.quantity) || 1;
    const cartId = parseInt(req.body.cartId); 

    if (!cartId) throw new Error('cartId diperlukan');

    const data = await this.#service.addProductToCart(productId, quantity);

    return this.created(res, data, 'Produk berhasil ditambahkan ke cart');
  });

  findAll = this.wrapper(async (req, res) => {
    const data = await this.#service.findAll(req.query);
    return this.ok(res, data, 'Banyak cart berhasil didapatkan');
  });

  create = this.wrapper(async (req, res) => {
    const data = await this.#service.create(req.body);
    return this.created(res, data, 'Cart berhasil dibuat');
  });

  update = this.wrapper(async (req, res) => {
    const data = await this.#service.update(req.params.id, req.body);
    return this.ok(res, data, 'cart berhasil diperbarui');
  });

  deleteQty = this.wrapper(async (req, res) => {
    const data = await this.#service.deleteQty(req.params.id);
    const message = data.quantity
      ? `Quantity berkurang menjadi ${data.quantity}`
      : 'Item dihapus dari cart';
    return this.ok(res, data, message);
  });

  clear = this.wrapper(async (req, res) => {
    const data = await this.#service.clearCart();
    return this.ok(res, data, 'Semua cart berhasil dihapus');
  });

  summary = this.wrapper(async (req, res) => {
    const data = await this.#service.getSummary();
    return this.ok(res, data, 'Summary cart berhasil didapatkan');
  });
}

export default cartController;
