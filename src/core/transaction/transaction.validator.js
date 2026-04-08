import Joi from "joi";

export const transactionValidator = {
create: Joi.object({
  name: Joi.string().required(),
  noWa: Joi.string().required(),
  paymentMethod: Joi.string()
    .valid("CASH", "DEBIT", "CREDIT", "TRANSFER")
    .default("CASH"),
  cash: Joi.number().integer().min(0).required(),
  discount: Joi.number().integer().min(0).default(0),
  ppn: Joi.number().integer().min(0).default(0),
  description: Joi.string().optional().allow(""),
}),
  update: Joi.object({
    // no-data
  }),
};

export default transactionValidator;