import type { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import { Auth } from "../model/association.js";

export const get_profile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const user = await Auth.findByPk(userId, {
      attributes: { exclude: ["password", "otp", "otpTime"] } 
    });

    if (!user) return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));

    res.status(200).json({ success: true, data: user });
  } catch (error) {
    next(error);
  }
};

export const update_profile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const { first_name, last_name, phone_number } = req.body;

    const user = await Auth.findByPk(userId);
    if (!user) return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));

    await user.update({
      first_name: first_name || user.dataValues.first_name,
      last_name: last_name || user.dataValues.last_name,
      phone_number: phone_number || user.dataValues.phone_number,
    });

    res.status(200).json({
      success: true,
      message: "Profil muvaffaqiyatli yangilandi",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const change_password = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = (req as any).user?.id;
    const { old_password, new_password } = req.body;

    const user = await Auth.findByPk(userId);
    if (!user) return next(CustomErrorHandler.NotFound("Foydalanuvchi topilmadi"));

    const isMatch = await bcrypt.compare(old_password, user.dataValues.password);
    if (!isMatch) {
      return next(CustomErrorHandler.BadRequest("Eski parol noto'g'ri"));
    }
    
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(new_password, salt);

    await user.update({ password: hashedPassword });

    res.status(200).json({
      success: true,
      message: "Parol muvaffaqiyatli o'zgartirildi"
    });
  } catch (error) {
    next(error);
  }
};