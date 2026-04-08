import Joi from 'joi';
import constant from '../../config/constant.js';

export const productValidator = {
  create: Joi.object({
    name: Joi.string().max(100).required().messages({
      'string.empty': 'Nama produk tidak boleh kosong',
      'string.max': 'Nama produk maksimal 100 karakter',
    }),
    description: Joi.string().optional(),
    type: Joi.string().optional(),
    SKU: Joi.string().max(50).required().messages({
      'string.empty': 'SKU tidak boleh kosong',
    }),
    price: Joi.number().positive().required().messages({
      'number.base': 'Harga harus berupa angka',
      'number.positive': 'Harga harus positif',
    }),
    stock: Joi.number().integer().min(0).required().messages({
      'number.base': 'Stok harus berupa angka',
      'number.min': 'Stok tidak boleh negatif',
    }),
    categoryId: Joi.number().integer().required().messages({
      'string.guid': 'ID kategori harus berupa UUID',
    }),
  }),

  update: Joi.object({
    name: Joi.string().max(100).optional().messages({
      'string.max': 'Nama produk maksimal 100 karakter',
    }),
    description: Joi.string().optional(), 
    SKU: Joi.string().max(50).optional().messages({
      'string.max': 'SKU maksimal 50 karakter',
    }),
    price: Joi.number().positive().optional().messages({
      'number.positive': 'Harga harus positif',
    }),
    stock: Joi.number().integer().min(0).optional().messages({
      'number.min': 'Stok tidak boleh negatif',
    }),
    categoryId: Joi.number().integer().optional().messages({
      'string.guid': 'ID kategori harus berupa UUID',
    }),
  }),
};

export default productValidator;