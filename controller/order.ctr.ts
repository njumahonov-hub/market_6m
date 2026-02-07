import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import { Order, Product } from "../model/association.js";


Order.sync({force: false})

export const get_myall_orders = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user?.id;

    if (!userId) {
      return next(CustomErrorHandler.Unauthorized("Foydalanuvchi aniqlanmadi"));
    }

    const orders = await Order.findAll({
      where: {
        user_id: userId 
      },
      order: [['createdAt', 'DESC']] 
    });

    res.status(200).json({
      success: true,
      data: orders
    });

  } catch (error) {
    next(error);
  }
};


export const add_order = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { product_id, quantity, adress } = req.body;

    const userId = (req as any).user?.id;
    if (!userId) {
      return next(CustomErrorHandler.Unauthorized("Foydalanuvchi aniqlanmadi!"));
    }

    const product = await Product.findByPk(product_id);
    if (!product) {
      return next(CustomErrorHandler.NotFound("Mahsulot topilmadi!"));
    }

    if (product.dataValues.quantity < quantity) {
      return next(CustomErrorHandler.BadRequest("Omborda mahsulot yetarli emas!"));
    }

    const newOrder = await Order.create({
      user_id: userId,
      product_id,
      quantity,
      adress,
    });

    await product.update({
      quantity: product.dataValues.quantity - quantity
    });

    res.status(201).json({
      success: true,
      message: "Buyurtma muvaffaqiyatli qabul qilindi",
      data: newOrder,
    });
  } catch (error) {
    next(error);
  }
};

export const update_order = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = Number(req.params.id);
    const userId = (req as any).user?.id;
    const { quantity, adress } = req.body;

    const order = await Order.findByPk(orderId);
    if (!order) {
      return next(CustomErrorHandler.NotFound("Buyurtma topilmadi!"));
    }

    if (order.dataValues.user_id !== userId && (req as any).user?.role !== "admin") {
      return next(CustomErrorHandler.Forbidden("Ruxsat berilmadi!"));
    }

    if (quantity && quantity !== order.dataValues.quantity) {
      const product = await Product.findByPk(order.dataValues.product_id);
      if (!product) {
        return next(CustomErrorHandler.NotFound("Mahsulot topilmadi!"));
      }

      const difference = quantity - order.dataValues.quantity;

      if (product.dataValues.quantity < difference) {
        return next(CustomErrorHandler.BadRequest("Omborda yetarli mahsulot yo'q!"));
      }

      await product.update({
        quantity: product.dataValues.quantity - difference
      });
    }

    await order.update({
      quantity: quantity || order.dataValues.quantity,
      adress: adress || order.dataValues.adress
    });

    await order.reload();

    res.status(200).json({
      success: true,
      message: "Buyurtma yangilandi",
      data: order
    });
  } catch (error) {
    next(error);
  }
};

export const delete_order = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orderId = Number(req.params.id);
    const userId = (req as any).user?.id; 

    const order = await Order.findByPk(orderId);

    if (!order) {
      return next(CustomErrorHandler.NotFound("Buyurtma topilmadi!"));
    }

    if (order.dataValues.user_id !== userId && (req as any).user?.role !== "admin") {
      return next(CustomErrorHandler.Forbidden("Siz boshqa foydalanuvchining buyurtmasini o'chira olmaysiz!"));
    }

    const product = await Product.findByPk(order.dataValues.product_id);

    if (product) {
      const newQuantity = product.dataValues.quantity + order.dataValues.quantity;
      await product.update({ quantity: newQuantity });
    }
    await order.destroy();

    res.status(200).json({
      success: true,
      message: "Buyurtma muvaffaqiyatli bekor qilindi va mahsulot omborga qaytarildi"
    });
  } catch (error) {
    next(error);
  }
};

