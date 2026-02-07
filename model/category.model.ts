import { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/db_config.js";

 interface CategoryAttributes {
  id: number;
  name: string;
  description?: string;
  image?: string;
  adminId: number
}

interface CategoryCreationAttributes extends Optional<
  CategoryAttributes,
  "id" | "description" | "image"
> {}

export class Category
  extends Model<CategoryAttributes, CategoryCreationAttributes>
  implements CategoryAttributes
{
  public id!: number;
  public name!: string;
  public description?: string;
  public image?: string;
  public adminId!: number;
  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Category.init(
  {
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
       adminId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "auths", 
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
    },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: true,
  },
);
