import Joi from "joi";

export const profileValidator = {
  update: Joi.object({
    outletName: Joi.string().max(100).optional().messages({
      "string.empty": "Nama Outlet tidak boleh kosong",
      "string.max": "Nama Outlet maksimal 100 karakter",
    }),
    // description: Joi.string().optional(),
    noWa: Joi.string().max(50).optional().messages({
      "string.empty": "nomor Whatsapp tidak boleh kosong",
    }),
    email: Joi.string().max(50).optional().messages({
    "string.empty": "email tidak boleh kosong",
    }),
    PPN: Joi.number().positive().optional().messages({
      "number.base": "PPN harus berupa angka",
      "number.positive": "Harga harus positif",
    }),
})
};

export default profileValidator;
