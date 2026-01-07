// src/modules/vendor/vendor.controller.ts
import { Request, Response } from "express";
import { VendorService } from "./vendor.service";

const createVendor = async (req: Request, res: Response) => {
  const vendor = await VendorService.createVendor(req.body);
  res.status(201).json(vendor);
};

const getAllVendors = async (_req: Request, res: Response) => {
  const vendors = await VendorService.getAllVendors();
  res.json(vendors);
};

const getVendorById = async (req: Request, res: Response) => {
  const vendor = await VendorService.getVendorById(req.params.id);
  res.json(vendor);
};

const updateVendor = async (req: Request, res: Response) => {
  const vendor = await VendorService.updateVendor(req.params.id, req.body);
  res.json(vendor);
};

const deleteVendor = async (req: Request, res: Response) => {
  await VendorService.deleteVendor(req.params.id);
  res.json({ success: true, message: "Vendor deleted" });
};

export const VendorController = {
  createVendor,
  getAllVendors,
  getVendorById,
  updateVendor,
  deleteVendor,
};
