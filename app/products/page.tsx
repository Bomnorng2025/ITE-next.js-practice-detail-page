"use client";
import { ProductCardComponent } from "@/components/product/product-card";
// import ProductCardComponent from "@/components/product/product-card";
import { ProductType } from "@/lib/type";
import Link from "next/link";
import { useEffect, useState } from "react";

type productData = ProductType[];

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ProductPage() {
  const [products, setProducts] = useState<productData>();
  //   useEffect
  useEffect(() => {
    async function getData() {
      const res = await fetch(`${BASE_URL}/api/v1/products/`);
      const data = await res.json();
      setProducts(data);
    }
    getData();
  }, []);
  console.log("Data : ", products);

  return (
    <div className="grid grid-cols-4">
      {products?.map((product) => (
        <Link key={product.id} href={`/products/${product.id}`}>
          <ProductCardComponent
            id={product.id}
            title={product.title}
            description={product.description}
          />
        </Link>
      ))}
    </div>
  );
}
