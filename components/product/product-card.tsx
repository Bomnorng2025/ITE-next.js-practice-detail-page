"use client";

import { ProductType } from "@/lib/type";

// import { ProductByIdType, ProductType } from "@/lib/type";
// import Image from "next/image";

export function ProductCardComponent({ id, title, description }: ProductType) {
  return (
    <div className="bg-amber-300 hover:bg-amber-200 hover:scale-[1.02] transition active:bg-amber-300 p-4 m-1.5 rounded-lg cursor-pointer">
      <p className="text-2xl bg-blue-500 text-white px-3 py-1 rounded-lg w-fit">
        ID: {id}
      </p>
      <h2 className="text-2xl my-2.5">{title}</h2>
      <p className="text-lg line-clamp-3">{description}</p>
    </div>
  );
}

// export function ProductDetailComponent({
//   title,
//   description,
//   price,
//   images,
// }: ProductByIdType) {
//   return (
//     <div className=" bg-amber-300 p-4 m-1.5 rounded-lg">
//       <div className="grid grid-cols-2">
//         <img src={images[0]} width={300} />
//         <div>
//           <h2 className="text-2xl my-2.5">{title}</h2>
//           <p className="text-2xl bg-blue-500 text-white px-3 py-1 rounded-lg w-fit">
//             Price: {price} $
//           </p>
//         </div>
//       </div>
//       <p className="text-lg line-clamp-3">{description}</p>
//     </div>
//   );
// }
