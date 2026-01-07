// src/modules/vendor/vendor.service.ts
import { prisma } from "../../../../../utils/prisma";

const createVendor = async (payload: {
  userId: string;
  shopName: string;
  description?: string;
  address: string;
}) => {
  return prisma.vendor.create({
    data: payload,
  });
};

const getAllVendors = async () => {
  return prisma.vendor.findMany({
    include: {
      user: true,
      products: true,
    },
  });
};

const getVendorById = async (id: string) => {
  return prisma.vendor.findUnique({
    where: { id },
    include: {
      user: true,
      products: true,
    },
  });
};

const updateVendor = async (id: string, payload: any) => {
  return prisma.vendor.update({
    where: { id },
    data: payload,
  });
};

const deleteVendor = async (id: string) => {
  return prisma.vendor.delete({
    where: { id },
  });
};

export const VendorService = {
  createVendor,
  getAllVendors,
  getVendorById,
  updateVendor,
  deleteVendor,
};
