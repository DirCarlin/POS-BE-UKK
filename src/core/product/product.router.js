import { Router } from 'express';
import validatorMiddleware from '../../middlewares/validator.middleware.js';
import productController from './product.controller.js';
import productValidator from './product.validator.js';
import { baseValidator } from '../../base/validator.base.js';
import auth from '../../middlewares/auth.middleware.js';
import { uploadProductImage } from '../../middlewares/upload.middleware.js';

const r = Router(),
  validator = productValidator,
  controller = new productController();

r.get(
  '/show-all',
  validatorMiddleware({ query: baseValidator.browseQuery }),
  controller.findAll
);

r.get('/show-one/:id', controller.findById);

r.post(
  '/create',
  auth(['ADMIN']),
  uploadProductImage, // Middleware untuk upload gambar
  validatorMiddleware({ body: validator.create }),
  controller.create
);

r.put(
  '/update/:id',
  auth(['ADMIN']),
  uploadProductImage,
  validatorMiddleware({ body: validator.update }),
  controller.update
);

r.delete('/delete/:id', auth(['ADMIN']), controller.delete);

// ✅ Bagian akhir
const productRouter = r;
export default productRouter;
