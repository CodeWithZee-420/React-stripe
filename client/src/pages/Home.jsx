import products from "../../api/product.json";
import ProductCard from "../components/ProductCard";
import { checkout } from "../utils/checkout";

function Home() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-400 via-purple-500 to-pink-600 py-16 px-6">
      <h1 className="text-4xl font-extrabold text-white text-center mb-12">
        Our Products
      </h1>

      {/* Grid with 1 column on mobile, 2 on small, 3 on medium, 4 on large */}
      <div className="grid gap-8 grid-cols-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 max-w-7xl mx-auto">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            product={p}
            onBuy={() => checkout([{ ...p, quantity: 1 }])}
          />
        ))}
      </div>
    </div>
  );
}

export default Home;

