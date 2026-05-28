// "use client";

// import { ProductByIdType } from "@/lib/type";

import { ProductType } from "@/lib/type";
// import { useEffect, useState } from "react";

type productDataById = Promise<ProductType>;

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default async function GetProductById(id: string): productDataById {
  //   const [product, setProduct] = useState<productDataById>();
  //   useEffect(() => {
  // async function getData() {
  const res = await fetch(`${BASE_URL}/api/v1/products/${id}`);
  const data = await res.json();
  //   setProduct(data);
  // }
  // getData();
  //   });
  console.log("Data : ", data);
  return data;
}
