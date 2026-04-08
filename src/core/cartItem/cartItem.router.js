import { Router } from 'express';
import validatorMiddleware from '../../middlewares/validator.middleware.js';
import cartController from './cartItem.controller.js';
import cartValidator from './cartItem.validator.js';
import { baseValidator } from '../../base/validator.base.js';
import auth from '../../middlewares/auth.middleware.js';

const r = Router(),
  validator = cartValidator,
  controller = new cartController();

// Public Routes
r.get(
  '/show-all',
  validatorMiddleware({ query: baseValidator.browseQuery }),
  controller.findAll
);


r.post(
  '/create',
  auth(['USER','ADMIN']),

  validatorMiddleware({ body: validator.create }),
  controller.create
);

r.put(
  '/update/:id',
  auth(['USER', 'ADMIN']),
  validatorMiddleware({ body: validator.update }),
  controller.update
);

r.delete(
  '/deleteQty/:id',
  // auth(['ADMIN']),
  controller.deleteQty
);

// Admin Only Routes
r.delete(
  '/clear',
  auth(['ADMIN']), // Hanya ADMIN yang bisa clear all cart
  controller.clear
);

r.get(
  '/summary',
  auth(['USER', 'ADMIN']),
  controller.summary
);


const cartItemRouter = r;
export default cartItemRouter;
