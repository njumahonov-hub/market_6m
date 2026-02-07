

import {DataTypes, Model} from "sequelize"
import sequelize from "../config/db_config.js"

export class Saved extends Model {
    saved?: boolean;
    user_id?: number;
    product_id?: number;
   
}

Saved.init({
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
     saved: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: false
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
    

},
{
    tableName: "saveds",
    timestamps: true,
    sequelize
})

