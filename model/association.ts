import { Auth } from "./auth.model.js";
import { Category } from "./category.model.js";
import { Product } from "./product.model.js";
import { Order } from "./order.model.js";
import { Saved } from "./saved.model.js";
// import { OrderItem } from "./order.item.model.js";

Auth.hasMany(Category, {foreignKey: "adminId", as: "categories",});
Category.belongsTo(Auth, {foreignKey: "adminId",as: "admin",});

Category.hasMany(Product, {foreignKey: "categoryId", as: "products",});
Product.belongsTo(Category, {foreignKey: "categoryId",as: "category",});

Auth.hasMany(Product, {foreignKey: "adminId",as: "products",});
Product.belongsTo(Auth, { foreignKey: "adminId",as: "admin",});


Auth.hasMany(Order, { foreignKey: "userId", as: "orders" });
Order.belongsTo(Auth, { foreignKey: "userId", as: "user" });

Product.hasMany(Order, { foreignKey: "product_id", as: "order_fk"})
Order.belongsTo(Product, {foreignKey: "product_id", as: "product_fk"})


Auth.hasMany(Saved, { foreignKey: "user_id", as: "saveds" });
Saved.belongsTo(Auth, { foreignKey: "user_id", as: "user" });

Product.hasMany(Saved, { foreignKey: "product_id", as: "product_saveds" });
Saved.belongsTo(Product, { foreignKey: "product_id", as: "product" });

Auth.belongsToMany(Product, { through: Saved, foreignKey: "user_id", otherKey: "product_id", as: "favoriteProducts" });
Product.belongsToMany(Auth, { through: Saved, foreignKey: "product_id", otherKey: "user_id", as: "favoritedByUsers" });

export { Category, Product, Auth, Order, Saved };
