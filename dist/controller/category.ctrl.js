import { Category } from "../model/category.model.js";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
Category.sync({ force: false });
export const get_all_category = async (req, res, next) => {
    try {
        const category = await Category.findAll();
        res.status(200).json(category);
    }
    catch (error) {
        next(error);
    }
};
export const add_category = async (req, res, next) => {
    try {
        const { name, description } = req.body;
        if (!req.file) {
            return res.status(400).json({ message: "Image is required" });
        }
        const image = `/images/${req.file.filename}`;
        await Category.create({ name, description, image });
        res.status(201).json({
            message: "added category"
        });
    }
    catch (error) {
        next(error);
    }
};
export const get_one_category = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const category = await Category.findByPk(id);
        if (!category) {
            throw CustomErrorHandler.NotFound("Category not found");
        }
        res.status(200).json({
            category,
        });
    }
    catch (error) {
        next(error);
    }
};
export const update_category = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const { name, description } = req.body;
        const category = await Category.findByPk(id);
        if (!category) {
            throw CustomErrorHandler.NotFound("category not found");
        }
        let imagePath;
        if (req.file) {
            imagePath = `/images/${req.file.filename}`;
        }
        const payload = {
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
    }
    catch (error) {
        next(error);
    }
};
export const delete_category = async (req, res, next) => {
    try {
        const id = Number(req.params.id);
        const category = await Category.findByPk(id);
        if (!category) {
            throw CustomErrorHandler.NotFound("category not found");
        }
        await Category.destroy({ where: { id: id } });
        res.status(200).json({
            message: "delete Succesfuly"
        });
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=category.ctrl.js.map