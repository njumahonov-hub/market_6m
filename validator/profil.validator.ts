import Joi from "joi";

export const profileSchema = {
  update: Joi.object({
    first_name: Joi.string().pattern(/^[a-zA-Z]+$/).min(2).max(30).messages({
      "string.pattern.base": "Ism faqat harflardan iborat bo'lishi kerak",
      "string.min": "Ism kamida 2 ta harf bo'lishi kerak"
    }),
    last_name: Joi.string().pattern(/^[a-zA-Z]+$/).min(2).max(30).messages({
      "string.pattern.base": "Familiya faqat harflardan iborat bo'lishi kerak"
    }),
    phone_number: Joi.string().pattern(/^[0-9]{9,15}$/).messages({
      "string.pattern.base": "Telefon raqami 9 tadan 15 tagacha raqam bo'lishi kerak"
    })
  }).min(1), 
  changePassword: Joi.object({
    old_password: Joi.string().required().messages({
      "any.required": "Eski parolni kiritish majburiy"
    }),
    new_password: Joi.string().min(8).max(100).required().messages({
      "string.min": "Yangi parol kamida 8 ta belgidan iborat bo'lishi kerak",
      "any.required": "Yangi parolni kiritish majburiy"
    })
  })
};