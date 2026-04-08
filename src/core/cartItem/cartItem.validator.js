import Joi from 'joi';

// const cartSchema = {
//   name: Joi.string().required().messages({
//     'string.base': 'Nama harus berupa string',
//     'string.empty': 'Nama tidak boleh kosong',
//     'any.required': 'Nama wajib diisi',
//   }),
//   description: Joi.string().optional().allow(null, ''),
//   price: Joi.number().required().messages({
//     'number.base': 'Harga harus berupa angka',
//     'any.required': 'Harga wajib diisi',
//   }),
//   quantity: Joi.number().integer().min(1).required().messages({
//     'number.base': 'Jumlah harus angka',
//     'number.min': 'Jumlah minimal 1',
//     'any.required': 'Jumlah wajib diisi',
//   }),
//   size: Joi.string().optional(),
//   image: Joi.string().uri().optional(),
// };
export const cartValidator = {
  create: Joi.object({
    productId: Joi.number().integer().required().messages({
      'number.base': 'Product ID harus berupa angka',
      'any.required': 'Product ID wajib diisi',
    }),
    quantity: Joi.number().integer().min(1).required().messages({
      'number.base': 'Jumlah harus angka',
      'number.min': 'Jumlah minimal 1',
      'any.required': 'Jumlah wajib diisi',
    }),
    // cartId: Joi.number().integer().required(),
    // Hapus field lainnya yang tidak diperlukan
  }),

  update: Joi.object({
    quantity: Joi.number().integer().min(1).optional().messages({
      'number.min': 'Jumlah minimal 1',
    }),
  }),
};

export default cartValidator;