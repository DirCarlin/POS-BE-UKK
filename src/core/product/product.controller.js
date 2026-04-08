import BaseController from '../../base/controller.base.js';
import { NotFound } from '../../exceptions/catch.execption.js';
import productService from './product.service.js';
// import upload from '../../middlewares/upload.middleware.js';
class productController extends BaseController {
  #service;

  constructor() {
    super();
    this.#service = new productService();
  }

  // ✅ Ambil semua produk
  findAll = this.wrapper(async (req, res) => {
    const data = await this.#service.findAll(req.query);

    return this.ok(res, data, 'Banyak product berhasil didapatkan');
  });

  // ✅ Ambil produk berdasarkan ID
  findById = this.wrapper(async (req, res) => {
    const data = await this.#service.findById(req.params.id);
    if (!data) throw new NotFound('product tidak ditemukan');

    return this.ok(res, data, 'product berhasil didapatkan');
  });

  create = this.wrapper(async (req, res) => {
    const body = req.body;
    const file = req.file;

    console.log(req);
    
    const data = await this.#service.create(body, file);
    return this.created(res, data, 'product berhasil dibuat');
  });



  // ✅ Update produk 
  update = this.wrapper(async (req, res) => {
    const file = req.file;
    const body = req.body;

    const data = await this.#service.update(req.params.id, body, file);
    return this.ok(res, data, 'product berhasil diperbarui');
  });

  // ✅ Hapus produk
  delete = this.wrapper(async (req, res) => {
    const data = await this.#service.delete(req.params.id);
    return this.ok(res, data, 'product berhasil dihapus');
  });
}
export default productController;
