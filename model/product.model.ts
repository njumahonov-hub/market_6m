import  { DataTypes, Model, type Optional } from "sequelize";
import sequelize from "../config/db_config.js";

interface ProductAttributes {
  id: number;
  name: string;
  description?: string;
  price: number;
  discountPrice?: number;
  quantity: number;
  image?: string[];
  status: "active" | "inactive";
  categoryId: number;
  adminId: number;
}

interface ProductCreationAttributes extends Optional<
  ProductAttributes,
  "id" | "description" | "discountPrice" | "image" | "status"
> {}

export class Product
  extends Model<ProductAttributes, ProductCreationAttributes>
  implements ProductAttributes
{
  public id!: number;
  public name!: string;
  public description?: string;
  public price!: number;
  public discountPrice?: number;
  public quantity!: number;
  public image?: string[];
  public status!: "active" | "inactive";
  public categoryId!: number;
  public adminId!: number;

  public readonly createdAt!: Date;
  public readonly updatedAt!: Date;
}

Product.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },

    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notNull: { msg: "Product name is required" },
        notEmpty: { msg: "Product name cannot be empty" },
      },
    },

    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },

    price: {
      type: DataTypes.FLOAT,
      allowNull: false,
      validate: {
        notNull: { msg: "Price is required" },
        min: 0,
      },
    },

    discountPrice: {
      type: DataTypes.FLOAT,
      allowNull: true,
      validate: {
        min: 0,
      },
    },

    quantity: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
      validate: {
        min: 0,
      },
    },

    image: {
      type: DataTypes.ARRAY(DataTypes.STRING),
      allowNull: false,
    },

    status: {
      type: DataTypes.ENUM("active", "inactive"),
      defaultValue: "active",
    },

    categoryId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "categories",
        key: "id",
      },
      onDelete: "CASCADE",
      onUpdate: "CASCADE",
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
    modelName: "Product",
    tableName: "products",
    timestamps: true,
  }
);
