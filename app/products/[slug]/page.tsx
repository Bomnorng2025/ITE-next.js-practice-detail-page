import { notFound } from "next/navigation";

type ParamType = {
  params: Promise<{ slug: string }>;
};

export default async function DetailPage({ params }: ParamType) {
  const { slug } = await params;

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
  const res = await fetch(`${BASE_URL}/api/v1/products/${slug}`);
  if (!res.ok) {
    notFound();
  }
  const product = await res.json();

  return (
    <div className="bg-amber-300 rounded-lg m-1.5 shadow-xl overflow-hidden p-5 hover:shadow-2xl transition-all duration-300">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div className="relative group overflow-hidden rounded-lg ">
          <img
            src={product.images[0]}
            alt={product.title}
            className="w-full object-cover hover:scale-105  duration-500"
          />

          <span className="absolute top-4 left-4 bg-blue-500 text-white px-4 py-1 rounded-full text-sm font-semibold shadow-md">
            {product.category.name}
          </span>
        </div>

        <div className="flex flex-col justify-center text-blue-950">
          <h2 className="text-4xl font-extrabold mb-4 ">{product.title}</h2>

          <p className="text-lg  text-blue-950 mb-6">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="bg-blue-500 text-white px-6 py-3 rounded-lg text-2xl font-bold shadow-lg">
              ${product.price}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-blue-500/20 text-sm text-blue-950/70">
            <p>
              Product ID: <span className="font-semibold">{product.id}</span>
            </p>
            <p>
              Slug: <span className="font-semibold">{product.slug}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
