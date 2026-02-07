

import {DataTypes, Model} from "sequelize"
import sequelize from "../config/db_config.js"

export class Order extends Model {
    user_id?: number;
    product_id?: number;
    quantity?: number;
    adress?: string;
}

Order.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
     user_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: "auths",
            key: "id"
        }
    },
     product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
         references: {
            model: "products",
            key: "id"
        }
    },
     quantity: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
     adress: {
        type: DataTypes.STRING,
        allowNull: false
    },
  

},
{
    tableName: "orders",
    timestamps: true,
    sequelize
})

