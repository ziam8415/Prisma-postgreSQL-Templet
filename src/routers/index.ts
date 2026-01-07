import { Router } from "express";
import { UserRoutes } from "../modules/user/user.routes";
import { ProductRoutes } from "../modules/Food_Beverages/Grocery_Store/Spice_Herb_Shop/product/product.routes";
import { VendorRoutes } from "../modules/Food_Beverages/Grocery_Store/Spice_Herb_Shop/vendor/vendor.routes";
import { CategoryRoutes } from "../modules/Food_Beverages/Grocery_Store/Spice_Herb_Shop/category/category.route";

const router = Router();

router.use("/users", UserRoutes);
router.use("/vendors", VendorRoutes);
router.use("/categories", CategoryRoutes);
router.use("/products", ProductRoutes);

export default router;
