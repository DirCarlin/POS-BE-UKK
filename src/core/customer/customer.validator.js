import Joi from "joi";

export const customerValidator = {
  create: Joi.object({
    name: Joi.string().required().messages({
      "string.empty": "Nama customer tidak boleh kosong"
    }),
    noWa: Joi.string().required().messages({
      "string.empty": "Nomor Whatsapp tidak boleh kosong"
  })
  }),
  update: Joi.object({
    name: Joi.string().optional(),
    noWa: Joi.string().optional()
  }),
};

export default customerValidator;
