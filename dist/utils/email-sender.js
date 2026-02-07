import nodemailer from "nodemailer";
import { CustomErrorHandler } from "./custom_errorhandle.js";
export const sendMail = async (code, email) => {
    try {
        if (!process.env.APP_KEY) {
            throw new Error("APP_KEY muhit o'zgaruvchisi aniqlanmagan");
        }
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: "njumahonov@gmail.com",
                pass: process.env.APP_KEY,
            },
        });
        await transporter.sendMail({
            from: "njumahonov@gmail.com",
            to: email,
            subject: "Library verification",
            text: "Ushbu habarda tasdiqlash kodi keltirilgan",
            html: `<b>${code}</b>`,
        });
    }
    catch (error) {
        throw CustomErrorHandler.BadRequest(error.message);
    }
};
//# sourceMappingURL=email-sender.js.map