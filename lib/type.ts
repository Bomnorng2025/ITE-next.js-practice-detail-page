export type ProductType = {
  id: number;
  title: string;
  description: string;
};

export type ProductByIdType = ProductType & {
  price: number;
  images: string[];
};
