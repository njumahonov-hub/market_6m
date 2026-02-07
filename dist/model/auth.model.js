import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db_config.js";
export class Auth extends Model {
    id;
    username;
    email;
    password;
    role;
    otp;
    isVerified;
    otpTime;
    first_name;
    last_name;
    phone_number;
}
Auth.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notNull: { msg: "Username is required" },
            notEmpty: { msg: "Username cannot be empty" },
            len: {
                args: [3, 20],
                msg: "Username must be between 3 and 20 characters",
            },
        },
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notNull: { msg: "Email is required" },
            notEmpty: { msg: "Email cannot be empty" },
            isEmail: { msg: "Invalid email format" },
        },
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notNull: { msg: "Password is required" },
            notEmpty: { msg: "Password cannot be empty" },
            len: {
                args: [8, 100],
                msg: "Password must be at least 8 characters long",
            },
        },
    },
    role: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            isIn: {
                args: [["user", "admin"]],
                msg: "Role must be user or admin",
            },
        },
    },
    otp: {
        type: DataTypes.STRING,
        allowNull: false,
        validate: {
            notEmpty: { msg: "OTP is required" },
            len: {
                args: [4, 6],
                msg: "OTP must be 4 to 6 digits",
            },
            isNumeric: { msg: "OTP must be numeric" },
        },
    },
    isVerified: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false,
    },
    otpTime: {
        type: DataTypes.BIGINT,
        allowNull: false,
    },
    first_name: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            notEmpty: { msg: "First name is required" },
            isAlpha: { msg: "First name must contain only letters" },
        },
    },
    last_name: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            notEmpty: { msg: "Last name is required" },
            isAlpha: { msg: "Last name must contain only letters" },
        },
    },
    phone_number: {
        type: DataTypes.STRING,
        allowNull: true,
        validate: {
            notEmpty: { msg: "Phone number is required" },
            isNumeric: { msg: "Phone number must contain only digits" },
            len: {
                args: [10, 15],
                msg: "Phone number must be between 10 and 15 digits",
            },
        },
    },
}, {
    sequelize,
    modelName: "Auth",
    tableName: "auths",
});
//# sourceMappingURL=auth.model.js.map