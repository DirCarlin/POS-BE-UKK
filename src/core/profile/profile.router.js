import { Router } from "express";
import validatorMiddleware from "../../middlewares/validator.middleware.js";
import profileController from "./profile.controller.js";
import profileValidator from "./profile.validator.js";
import { baseValidator } from "../../base/validator.base.js";
import auth from "../../middlewares/auth.middleware.js";
import upload from "../../middlewares/multer.middleware.js";

const r = Router(),
  validator = profileValidator,
  controller = new profileController();

r.get(
  "/show-profile",
  auth(["USER", "ADMIN"]),
  controller.findAllProfile
)
  
  r.put(
    "/update/:id",
    auth(['ADMIN']),
    upload("/image", "image").fields([
      {name: "image"}
    ]),
    validatorMiddleware({ body: validator.update }),
    controller.update
    );

const profileRouter = r;
export default profileRouter;
