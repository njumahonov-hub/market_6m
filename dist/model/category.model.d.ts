import { Model, type Optional } from "sequelize";
interface CategoryAttributes {
    id: number;
    name: string;
    description?: string;
    image?: string;
}
interface CategoryCreationAttributes extends Optional<CategoryAttributes, "id" | "description" | "image"> {
}
export declare class Category extends Model<CategoryAttributes, CategoryCreationAttributes> implements CategoryAttributes {
    id: number;
    name: string;
    description?: string;
    image?: string;
    readonly createdAt: Date;
    readonly updatedAt: Date;
}
export {};
//# sourceMappingURL=category.model.d.ts.map