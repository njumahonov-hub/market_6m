
import type { NextFunction, Request, Response } from "express";
import type {  createCategorydto } from "../dto/category.dto.js";
import type { MulterRequest } from "../utils/multerRequest.js";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import { Category, Product } from "../model/association.js";

Category.sync({force: false})

 export const get_all_category = async (req: Request, res: Response, next: NextFunction) => {
    try {
       const category = await Category.findAll()

       res.status(200).json(category)

    } catch (error) {
        next(error)
    }


}

 export const add_category = async (req: MulterRequest, res: Response, next: NextFunction) => {
    try {
       const {name, description} = req.body as createCategorydto

  
    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const image = `/images/${req.file.filename}`;


       await Category.create({
         name, description, image,
         adminId:(req as any).user.id, 
       })

       res.status(201).json({
        message: "added category"
       })
        
    } catch (error) {
        next(error)
    }


}

export const get_one_category = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id  = Number(req.params.id) ;

    const category = await Category.findByPk(id);

    if (!category) {
      throw CustomErrorHandler.NotFound("Category not found");
    }

     const products = await Product.findAll({
      where: {
        categoryId: id, 
      },
    });
    res.status(200).json({
      category,
      products
    });
  } catch (error) {
    next(error);
  }
};


export const update_category = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const id = Number(req.params.id);

   
    const { name, description } = req.body;

    const category = await Category.findByPk(id);
    

    if (!category) {
      throw CustomErrorHandler.NotFound("category not found")
    }


    let imagePath: string | undefined;
if (req.file) {
  imagePath = `/images/${req.file.filename}`;
}

const payload: Partial<{ name: string; description?: string; image?: string }> = {
  name,
  description,
};

if (imagePath) {
  payload.image = imagePath;
}

await category.update(payload);


    res.status(200).json({
      message: "Category updated successfully",
      category,
    });
  } catch (error) {
    next(error);
  }
};



 export const delete_category = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const id = Number(req.params.id);



    const category = await Category.findByPk(id);
    

    if (!category) {
      throw CustomErrorHandler.NotFound("category not found")
    }

    await Category.destroy({where: {id: id}})

    res.status(200).json({
        message: "delete Succesfuly"
    })

    } catch (error) {
        next(error)
    }

}




