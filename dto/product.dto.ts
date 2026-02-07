
export interface Productcreatedto {
  id: number;
  name: string;
  description: string;
  price: number;
  discountPrice: number;
  quantity: number;
  image: string;
  status: "active" | "inactive";
  categoryId: number;
  adminId: number;
}