// src/modules/vendor/vendor.routes.ts
import { Router } from "express";
import { VendorController } from "./vendor.controller";

const router = Router();

router.post("/", VendorController.createVendor);
router.get("/", VendorController.getAllVendors);
router.get("/:id", VendorController.getVendorById);
router.put("/:id", VendorController.updateVendor);
router.delete("/:id", VendorController.deleteVendor);

export const VendorRoutes = router;
