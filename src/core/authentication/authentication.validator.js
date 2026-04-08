import Joi from "joi";
import constant from '../../config/constant.js';

export const AuthenticationValidator = {
  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().max(constant.MAX_LEN_PW).required(),
  }),

  register: Joi.object({
    email: Joi.string().email().required(),
    phoneWA: Joi.string().optional(),
    password: Joi.string().max(constant.MAX_LEN_PW).required(),
    confirm_password: Joi.string()
      .max(constant.MAX_LEN_PW)
      .valid(Joi.ref('password'))
      .messages({
        'any.only': 'Konfirmasi password tidak cocok dengan password',
      })
      .required(),
  }).custom((values) => {
    const { confirm_password, ...rest } = values;
    return rest;
  }),

  createCashier: Joi.object({
    name: Joi.string().max(50).required(),
    email: Joi.string().email().required(),
    noWa: Joi.string().max(20).required(),
    password: Joi.string().max(constant.MAX_LEN_PW).required(),
  }),

  // authentication.validator.js
  requestPasswordReset: Joi.object({
    email: Joi.string().email().required(),
  }),

  resetPassword: Joi.object({
    token: Joi.string().required(),
    newPassword: Joi.string().min(8).max(100).required(),
    confirmPassword: Joi.string().valid(Joi.ref('newPassword')).required(),
  }).custom((values) => {
    const { confirmPassword, ...rest } = values;
    return rest;
  }),

  refresh: Joi.object({
    refresh_token: Joi.string().required(),
  }),
  forgetPassword: Joi.object({
    email: Joi.string().required(),
  }),
  resetPassword: Joi.object({
    newPassword: Joi.string().required(),
    token: Joi.string().required(),
  }),
};

export default AuthenticationValidator;
