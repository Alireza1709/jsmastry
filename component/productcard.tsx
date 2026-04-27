"use client";

import { useCart } from "@/store/useCart";
import Image from "next/image";
import { useState } from "react";
import { toast } from "react-hot-toast";

type Product = {
  id: number;
  name: string;
  image: string;
  price: string | number;
};

export default function ProductCard({ product }: { product: Product }) {
  const { add, inc, dec, getQty, isLoading } = useCart();
  const qty = getQty(product.id);
  const loading = isLoading(product.id);

  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="bg-white shadow-md rounded-xl overflow-hidden relative group hover:shadow-xl transition-shadow duration-300"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="relative w-full h-60">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      <div className="p-4 flex flex-col gap-2">
        <h3 className="font-semibold text-gray-800 text-lg truncate">
          {product.name}
        </h3>
        <p className="text-gray-500">{product.price} تومان</p>

        {/* دکمه افزودن به سبد */}
        {qty === 0 ? (
          <button
            disabled={loading}
            onClick={() => add(product.id)}
            className={`mt-2 w-full text-white font-medium py-2 rounded-lg transition-colors duration-300 ${
              loading ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "..." : "افزودن به سبد"}
          </button>
        ) : (
          <div className="flex items-center justify-between mt-2 bg-gray-100 rounded-lg p-2">
            <button
              onClick={() => dec(product.id)}
              className="px-3 py-1 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
            >
              -
            </button>
            <span className="font-medium">{loading ? "..." : qty}</span>
            <button
              onClick={() => inc(product.id)}
              className="px-3 py-1 bg-green-500 text-white rounded-lg hover:bg-green-600 transition-colors"
            >
              +
            </button>
          </div>
        )}
      </div>

      {/* افکت hover */}
      {hovered && (
        <div className="absolute top-0 left-0 w-full h-full bg-black/20 pointer-events-none transition-opacity duration-300"></div>
      )}
    </div>
  );
}
