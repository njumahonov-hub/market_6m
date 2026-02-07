import { DataTypes, Model } from "sequelize";
import sequelize from "../config/db_config.js";
export class Category extends Model {
    id;
    name;
    description;
    image;
    createdAt;
    updatedAt;
}
Category.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            notNull: { msg: "Category name is required" },
            notEmpty: { msg: "Category name cannot be empty" },
        },
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    image: {
        type: DataTypes.STRING,
        allowNull: true,
    },
}, {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: true,
});
//# sourceMappingURL=category.model.js.map