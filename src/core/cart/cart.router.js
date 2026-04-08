import { Router } from "express";
import validatorMiddleware from "../../middlewares/validator.middleware.js";
import cartController from "./cart.controller.js";
import cartValidator from "./cart.validator.js";
import { baseValidator } from "../../base/validator.base.js";
import auth from "../../middlewares/auth.middleware.js";

const r = Router(),
  validator = cartValidator,
  controller = new cartController();

r.get(
  "/show-all",
  validatorMiddleware({ query: baseValidator.browseQuery }),
  controller.findAll
);

r.get("/show-one/:id", controller.findById);

r.post(
  '/create',
  auth(['USER', 'ADMIN']), // Diperbolehkan untuk USER dan ADMIN
  validatorMiddleware({ body: validator.create }),
  controller.create
  );
  
  r.put(
    "/update/:id",
    auth(['ADMIN']),
    validatorMiddleware({ body: validator.update }),
    controller.update
    );
    
  r.delete("/delete/:id", auth(['ADMIN']), controller.delete);

  // Tambahkan route berikut di cart.router.js
  r.post(
    "/checkout/:id",
    // auth(['USER', 'ADMIN']), // Hanya USER/ADMIN yang bisa checkout
    controller.checkout
  );

const cartRouter = r;
export default cartRouter;
