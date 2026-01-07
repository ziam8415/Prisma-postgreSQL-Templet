import { prisma } from "../../../../../utils/prisma";

export const createCategory = async (data: {
  name: string;
  slug: string;
  description?: string;
}) => {
  return prisma.category.create({
    data,
  });
};

export const getAllCategories = async () => {
  return prisma.category.findMany();
};

export const getCategoryById = async (id: number) => {
  return prisma.category.findUnique({
    where: { id },
  });
};

export const updateCategory = async (
  id: number,
  data: { name?: string; slug?: string; description?: string }
) => {
  return prisma.category.update({
    where: { id },
    data,
  });
};

export const deleteCategory = async (id: number) => {
  return prisma.category.delete({
    where: { id },
  });
};
