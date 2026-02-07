import type { Request, Response, NextFunction } from "express";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import { Product, Saved } from "../model/association.js";

Saved.sync({force: false})

export const toggle_saved = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const { product_id } = req.body;
    const userId = (req as any).user?.id;

    if (!userId) {
      return next(CustomErrorHandler.Unauthorized("Foydalanuvchi aniqlanmadi!"));
    }

    const product = await Product.findByPk(product_id);
    if (!product) {
      return next(CustomErrorHandler.NotFound("Mahsulot topilmadi!"));
    }

    const existingSaved = await Saved.findOne({
      where: {
        user_id: userId,
        product_id: product_id,
      },
    });

    if (existingSaved) {
      await existingSaved.destroy();
      
      return res.status(200).json({
        success: true,
        message: "Mahsulot saralanganlardan olib tashlandi",
        saved: false
      });
    } else {
      const newSaved = await Saved.create({
        user_id: userId,
        product_id: product_id,
        saved: true 
      });

      return res.status(201).json({
        success: true,
        message: "Mahsulot saralanganlarga qo'shildi",
        data: newSaved,
        saved: true
      });
    }
  } catch (error) {
    next(error);
  }
};


export const get_my_saved_products = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const userId = (req as any).user?.id;

    const savedItems = await Saved.findAll({
      where: { 
        user_id: userId 
      },
      include: [
        {
          model: Product,
          as: "product",
          attributes: ["id", "name", "price", "image", "description"] 
        }
      ],
      order: [['createdAt', 'DESC']] 
    });

    res.status(200).json({
      success: true,
      count: savedItems.length,
      data: savedItems
    });
  } catch (error) {
    next(error);
  }
};