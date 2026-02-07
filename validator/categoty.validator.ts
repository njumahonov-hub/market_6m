import Joi from "joi";

export const categorySchema = {
  create: Joi.object({
    name: Joi.string().min(2).max(50).required().messages({
      "string.empty": "Kategoriya nomi bo'sh bo'lmasligi kerak",
      "any.required": "Kategoriya nomi majburiy"
    }),
    description: Joi.string().max(500).optional(),
    image: Joi.string().optional()
  }),

  update: Joi.object({
    name: Joi.string().min(2).max(50).optional(),
    description: Joi.string().max(500).optional(),
    image: Joi.string().optional()
  }).min(1) 
};