export interface UpdateProductDto {
  productId: string;
  price: number;
  inventory: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  inventory: number;
  slug: string;
}
