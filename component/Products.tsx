import Image from "next/image";
import ProductCard from "../component/productcard";

type Product = {
  id: number;
  name: string;
  image: string;
  price: string | number;
};

async function getProducts() {
  const res = await fetch(
    "https://shop.pedarpesar.com/wp-json/pedarpesar/v1/discounts-products-home",
    { cache: "no-store" }
  );

  return res.json();
}

export default async function Products() {
  const products: Product[] = await getProducts();

  return (
    <div className="w-full my-20 container mx-auto">
      <h3 className="mb-8 text-2xl font-bold text-gray-800">محصولات تخفیفی</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.slice(0, 12).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
