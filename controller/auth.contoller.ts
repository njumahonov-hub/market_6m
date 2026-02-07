import { type Request, type Response, type NextFunction } from "express";
import bcryptjs from "bcryptjs";
import { CustomErrorHandler } from "../utils/custom_errorhandle.js";
import { sendMail } from "../utils/email-sender.js";
import { accessToken, refreshToken } from "../utils/token.js";
import { Auth } from "../model/association.js";

interface RegisterRequestBody {
  username: string;
  email: string;
  password: string;
  adminKey?: string;
}

Auth.sync({ force: false });

export const register = async (
  req: Request<{}, {}, RegisterRequestBody>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { username, email, password, adminKey } = req.body;

    if (!username || !email || !password) {
      throw CustomErrorHandler.Unauthorized(
        "Username, email, password are required!",
      );
    }

    const foundedEmail = await Auth.findOne({ where: { email } });
    if (foundedEmail) {
      throw CustomErrorHandler.BadRequest("Email already exists!");
    }

    const foundedUsername = await Auth.findOne({ where: { username } });
    if (foundedUsername) {
      throw CustomErrorHandler.BadRequest("Username already exists!");
    }

    const hash = await bcryptjs.hash(password, 12);

    const randomNumbers = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 10),
    ).join("");

    const time = Date.now() + 2 * 60 * 1000;

    let role = "user";

    if (adminKey === process.env.ADMIN_SECRET_KEY) {
      const adminExists = await Auth.findOne({ where: { role: "admin" } });
      if (!adminExists) {
        role = "admin";
      }
    }

    await Auth.create({
      username,
      email,
      password: hash,
      otp: randomNumbers,
      otpTime: time,
      role,
    });

    await sendMail(randomNumbers, email);

    res.status(201).json({
      message: "Registration successful!",
    });
  } catch (error) {
    next(error);
  }
};

interface VerifyOtpRequestBody {
  email: string;
  otp: string;
}
interface JwtPayload {
  id: number;
  username: string;
  email: string;
  role: string;
}

export const verifyOtp = async (
  req: Request<{}, {}, VerifyOtpRequestBody>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, otp } = req.body;

    const user = await Auth.findOne({ where: { email } });

    if (!user) {
      throw CustomErrorHandler.Unauthorized("User not found!");
    }

    const currentTime = Date.now();

    if (user.dataValues.otpTime! < currentTime) {
      throw CustomErrorHandler.BadRequest("OTP time expired");
    }

    if (user.dataValues.otp !== otp) {
      throw CustomErrorHandler.BadRequest("Wrong verification code");
    }

    await Auth.update({ isVerified: true }, { where: { id: user.dataValues.id } });

    const payload: JwtPayload = {
      id: user.id!,
      username: user.username!,
      email: user.email!,
      role: user.role!,
    };

    const access_token = accessToken(payload);
    const refresh_token = refreshToken(payload);

    res.cookie("access_token", access_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 15,
    });

    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 15,
    });

    res.status(200).json({
      success: true,
      message: "Verification successful",
      access_token,
    });
  } catch (error) {
    next(error);
  }
};

interface LoginRequestBody {
  email: string;
  password: string;
}

export const login = async (
  req: Request<{}, {}, LoginRequestBody>,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw CustomErrorHandler.Unauthorized("Email and password are required!");
    }

    const user = await Auth.findOne({ where: { email } });
    if (!user) {
      throw CustomErrorHandler.BadRequest("Email or password is incorrect!");
    }

    const isPasswordValid = await bcryptjs.compare(
      password,
      user.dataValues.password,
    );
    if (!isPasswordValid) {
      throw CustomErrorHandler.Unauthorized("Invalid password");
    }

    if (!user.dataValues.isVerified) {
      throw CustomErrorHandler.Unauthorized("User not verified");
    }

    const payload: JwtPayload = {
      id: user.dataValues.id!,
      username: user.dataValues.username!,
      email: user.dataValues.email!,
      role: user.dataValues.role!,
    };

    const access_token = accessToken(payload);
    const refresh_token = refreshToken(payload);

    res.cookie("access_token", access_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 15,
    });
    res.cookie("refresh_token", refresh_token, {
      httpOnly: true,
      maxAge: 1000 * 60 * 60 * 24 * 15,
    });

    res.status(200).json({
      message: "Login successful",
      access_token,
    });
  } catch (error) {
    next(error);
  }
};

export const logout = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    
    res.clearCookie("access_token");
    res.clearCookie("refresh_token");

    res.status(200).json({
      message: "Logged out successfully",
    });
  } catch (error) {
    next(error);
  }
};

interface ResendOtpRequestBody {
  email: string;
}

export const resendOtp = async (
  req: Request<{}, {}, ResendOtpRequestBody>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email } = req.body;

    
    const user = await Auth.findOne({ where: { email } });
    if (!user) {
      throw CustomErrorHandler.Unauthorized("User not found");
    }

    const randomNumbers = Array.from({ length: 6 }, () =>
      Math.floor(Math.random() * 10)
    ).join("");

    const otpExpire = Date.now() + 2 * 60 * 1000; 

    await Auth.update(
      { otp: randomNumbers, otpTime: otpExpire },
      { where: { id: user.dataValues.id } }
    );

 
    await sendMail(randomNumbers, email);

    
    res.status(200).json({
      message: "OTP resent successfully",
    });
  } catch (error) {
    next(error);
  }
};



interface ForgotPasswordRequestBody {
  email: string;
  otp: string;
  new_password: string;
}

export const forgotPassword = async (
  req: Request<{}, {}, ForgotPasswordRequestBody>,
  res: Response,
  next: NextFunction
) => {
  try {
    const { email, otp, new_password } = req.body;

    
    const user = await Auth.findOne({ where: { email } });
    if (!user) {
      throw CustomErrorHandler.Unauthorized("User not found");
    }

    
    const currentTime = Date.now();
    if (user.dataValues.otpTime < currentTime) {
      throw CustomErrorHandler.BadRequest("OTP time expired");
    }


    if (user.dataValues.otp !== otp) {
      throw CustomErrorHandler.BadRequest("Wrong verification code");
    }

    
    const hashedPassword = await bcryptjs.hash(new_password, 12);

    
    await Auth.update(
      { password: hashedPassword },
      { where: { id: user.dataValues.id } }
    );

    
    res.status(200).json({
      message: "Password updated successfully",
    });
  } catch (error) {
    next(error);
  }
};