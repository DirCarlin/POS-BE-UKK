import { Router } from 'express';
import validatorMiddleware from '../../middlewares/validator.middleware.js';
import AuthenticationController from './authentication.controller.js';
import AuthenticationValidator from './authentication.validator.js';
import auth from '../../middlewares/auth.middleware.js';

const r = Router(),
  validator = AuthenticationValidator,
  controller = new AuthenticationController();

r.post(
  '/login',
  validatorMiddleware({ body: validator.login }),
  controller.login
);

r.get('/generate-token', auth(), controller.generateToken);

r.post(
  '/cashier',
  auth(['ADMIN', 'USER']), // Only admin (roleId 2) can access this
  validatorMiddleware({ body: validator.createCashier }),
  controller.createCashier
);

r.get(
  '/show-all',
  auth(['ADMIN']), 
  controller.showAllCashiers
);

r.post(
  '/refresh',
  validatorMiddleware({ body: validator.refresh }),
  controller.refresh
);

r.post(
  '/forget-password',
  validatorMiddleware({ body: validator.forgetPassword}),
  controller.forgetPassword
);

r.post(
  '/reset-password',
  validatorMiddleware({ body: validator.resetPassword }),
  controller.resetPassword
)

const authenticationRouter = r;
export default authenticationRouter;
