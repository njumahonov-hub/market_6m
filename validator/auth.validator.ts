import Joi from "joi";

export const authSchema = {
  register: Joi.object({
    username: Joi.string().alphanum().min(3).max(20).required().messages({
      "string.min": "Username kamida 3 ta belgidan iborat bo'lishi kerak",
      "any.required": "Username kiritish majburiy"
    }),
    email: Joi.string().email().required().messages({
      "string.email": "Email formati noto'g'ri",
      "any.required": "Email kiritish majburiy"
    }),
    password: Joi.string().min(8).max(100).required().messages({
      "string.min": "Parol kamida 8 ta belgidan iborat bo'lishi kerak"
    }),
    role: Joi.string().valid("user", "admin").default("user"),
    first_name: Joi.string().pattern(/^[a-zA-Z]+$/).optional(),
    last_name: Joi.string().pattern(/^[a-zA-Z]+$/).optional(),
    phone_number: Joi.string().pattern(/^[0-9]{9,15}$/).optional()
  }),

  login: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().required()
  }),

  verifyOtp: Joi.object({
    email: Joi.string().email().required(),
    otp: Joi.string().length(4).pattern(/^[0-9]+$/).required().messages({
      "string.length": "OTP kod 4 raqamdan iborat bo'lishi kerak",
      "string.pattern.base": "OTP faqat raqamlardan iborat bo'lishi kerak"
    })
  })
};