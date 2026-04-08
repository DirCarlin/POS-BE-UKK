import express from 'express';
const router = express.Router();

import authenticationRouter from './core/authentication/authentication.router.js';
import productRouter from './core/product/product.router.js';
import profileRouter from './core/profile/profile.router.js';
import userRouter from './core/user/user.router.js';
import cartItemRouter from './core/cartItem/cartItem.router.js';
import cartRouter from './core/cart/cart.router.js';
import customerRouter from './core/customer/customer.router.js';
import transactionRouter from './core/transaction/transaction.router.js';
export const routeLists = [
  {
    path: '/auth',
    route: authenticationRouter,
  },
  {
    path: '/product',
    route: productRouter,
  },
  {
    path: '/profile',
    route: profileRouter,
  },
  {
    path: '/cartItem',
    route: cartItemRouter,
  },
  {
    path: 'cart',
    route: cartItemRouter
  },
  {
    path: '/user',
    route: userRouter,
  },
  {
    path: '/customer',
    route: customerRouter,
  },
  {
    path: '/transaction',
    route: transactionRouter,
  }
];

routeLists.forEach((route) => {
    router.use(route.path, route.route);
  });
  
  export default router;