/** @format */

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
}

export const fetchProducts = async (): Promise<Product[]> => {
  const response = await fetch(
    "https://res.cloudinary.com/sivadass/raw/upload/v1535817394/json/products.json",
  );
  if (!response.ok) throw new Error("Failed to fetch");
  return response.json();
};
