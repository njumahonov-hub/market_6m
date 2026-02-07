
import type { NextFunction, Request, Response } from "express";
import type { MulterRequest } from "../utils/multerRequest.js";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import type { Productcreatedto } from "../dto/product.dto.js";
import { Category, Product } from "../model/association.js";
import fs from "fs"; 
import path from "path";

Product.sync({force: false})

export const get_all_product = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        
        const offset = (page - 1) * limit;

        const { count, rows } = await Product.findAndCountAll({
            limit: limit,
            offset: offset,
            order: [['createdAt', 'DESC']],
        });

        const totalPages = Math.ceil(count / limit);


        res.status(200).json({
            success: true,
            total_in_db: count,
            current_page_count: rows.length, 
            data: rows,
            pagination: {
                totalItems: count,
                totalPages: Math.ceil(count / limit),
                currentPage: page,
                limit: limit
            }
        });

    } catch (error) {
        next(error);
    }
};
export const get_one_product = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = Number(req.params.id);

    const product = await Product.findByPk(productId, {
      include: [
        { model: Category, as: "category" }, 
      ],
    });

    if (!product) {
      return next(CustomErrorHandler.NotFound("Product not found"));
    }

    res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    next(error);
  }
};

export const add_product = async (
  req: MulterRequest,
  res: Response,
  next: NextFunction
) => {
  try {
    const {
      name,
      description,
      price,
      discountPrice,
      quantity,
      status,
      categoryId
    } = req.body as Productcreatedto;

    
    const category = await Category.findByPk(categoryId);
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    if (!req.files || !(req.files as Express.Multer.File[]).length) {
      return res.status(400).json({ message: "At least one image is required" });
    }

    const image= (req.files as Express.Multer.File[]).map(
      (file) => `/images/${file.filename}`
    );

    const product = await Product.create({
      name,
      description,
      price,
      discountPrice,
      quantity,
      status,
      categoryId: category.dataValues.id,
      image,
      adminId: (req as any).user.id,
    });

    res.status(201).json({
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};



export const update_product = async (
  req: any, 
  res: Response,
  next: NextFunction
) => {
  try {
    const productId = Number(req.params.id);

    const {
      name,
      description,
      price,
      discountPrice,
      quantity,
      status,
      categoryId,
    } = req.body;

    
    const product = await Product.findByPk(productId);
    if (!product) {
      return next(CustomErrorHandler.NotFound("Product not found"));
    }

    if (categoryId) {
      const category = await Category.findByPk(Number(categoryId));
      if (!category) {
        return next(CustomErrorHandler.NotFound("Category not found"));
      }
    }

    let images: string[] = product.image || [];

    if (req.files && (req.files as Express.Multer.File[]).length > 0) {
      const files = req.files as Express.Multer.File[];

      if (images.length > 0) {
        images.forEach((imgPath) => {
          const oldFileName = imgPath.split("/").pop();
          const oldPath = path.join(process.cwd(), "upload", "images", oldFileName || "");
          if (fs.existsSync(oldPath)) fs.unlinkSync(oldPath);
        });
      }

      images = files.map((file) => `/images/${file.filename}`);
    }

    const updateData: Partial<typeof product> = {
      name: name || product.name,
      description: description || product.description,
      price: price ?? product.price,
      discountPrice: discountPrice ?? product.discountPrice,
      quantity: quantity ?? product.quantity,
      status: status || product.status,
      categoryId: categoryId ? Number(categoryId) : product.categoryId,
      image: images,
    };

    
    await product.update(updateData);

    await product.reload();

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    next(error);
  }
};




 export const delete_product = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id);



    const product = await Product.findByPk(id);
    

    if (!product) {
      throw CustomErrorHandler.NotFound("product not found")
    }

    await Product.destroy({where: {id: id}})

    res.status(200).json({
        message: "delete Succesfuly"
    })

    } catch (error) {
        next(error)
    }

}




