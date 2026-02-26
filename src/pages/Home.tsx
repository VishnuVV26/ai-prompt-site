import { useEffect, useState } from "react";
import type { Product } from "../types/product.types";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json"
    )
      .then((res) => res.json())
      .then((data: Product[]) => setProducts(data));
  }, []);

  // Get unique categories
  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div>
      {/* 🔥 Banner */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center py-20 px-4">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Today Everything is FREE 🎉
        </h1>
        <p className="text-lg mb-6">
          Grab anything you want before we change our mind 😎
        </p>
        <button
          onClick={() => navigate("/shop")}
          className="bg-white text-indigo-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200 transition"
        >
          Start Shopping
        </button>
      </div>

      {/* 🛍 Shop By Categories */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-gray-800 mb-10 text-center">
          Shop By Categories
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {categories.map((category) => (
            <div
              key={category}
              onClick={() =>
                navigate(`/shop?category=${encodeURIComponent(category)}`)
              }
              className="cursor-pointer bg-white shadow-md rounded-xl p-8 text-center hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-indigo-600">
                {category}
              </h3>
              <p className="text-gray-500 mt-2">
                Explore all FREE items 🎁
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;