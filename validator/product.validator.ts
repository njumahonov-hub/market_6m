import Joi from "joi";

export const productSchema = {
  create: Joi.object({
    name: Joi.string().min(3).max(100).required(),
    description: Joi.string().max(1000).optional(),
    price: Joi.number().min(0).required(),
    discountPrice: Joi.number().min(0).less(Joi.ref('price')).optional().messages({
        'number.less': 'Chegirma narxi asosiy narxdan kichik bo\'lishi kerak'
    }),
    quantity: Joi.number().integer().min(0).required(),
    categoryId: Joi.number().integer().required(),
    status: Joi.string().valid("active", "inactive").default("active"),
    image: Joi.array().items(Joi.string()).optional()
  }),

  update: Joi.object({
    name: Joi.string().min(3).max(100).optional(),
    description: Joi.string().max(1000).optional(),
    price: Joi.number().min(0).optional(),
    discountPrice: Joi.number().min(0).optional(),
    quantity: Joi.number().integer().min(0).optional(),
    categoryId: Joi.number().integer().optional(),
    status: Joi.string().valid("active", "inactive").optional(),
    image: Joi.array().items(Joi.string()).optional()
  }).min(1)
};