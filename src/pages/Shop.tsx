import { useEffect, useMemo, useState } from "react";
import type { Product } from "../types/product.types";
import { useCart } from "../context/CartContext";
import { useNavigate, useSearchParams } from "react-router-dom";

const Shop = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchParams] = useSearchParams();
  const categoryFromURL = searchParams.get("category");
  const [selectedCategory, setSelectedCategory] = useState<string>(
    categoryFromURL || "All",
  );
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(
      "https://kolzsticks.github.io/Free-Ecommerce-Products-Api/main/products.json",
    )
      .then((res) => res.json())
      .then((data: Product[]) => {
        setProducts(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  
  useEffect(() => {
    if (categoryFromURL) {
      setSelectedCategory(categoryFromURL);
    }
  }, [categoryFromURL]);

  // Unique categories
  const categories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.category))],
    [products],
  );

  const subCategories = useMemo(
    () => ["All", ...new Set(products.map((p) => p.subCategory))],
    [products],
  );

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      const matchesSubCategory =
        selectedSubCategory === "All" ||
        product.subCategory === selectedSubCategory;

      const matchesPrice = product.priceCents <= maxPrice;

      return matchesCategory && matchesSubCategory && matchesPrice;
    });
  }, [products, selectedCategory, selectedSubCategory, maxPrice]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-96 text-xl font-semibold">
        Loading products...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <div className="lg:w-1/4 bg-white p-6 rounded-xl shadow-md h-fit">
          <h2 className="text-xl font-semibold mb-6 text-gray-800">Filters</h2>

          {/* Category */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Category</h3>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              {categories.map((cat) => (
                <option key={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* SubCategory */}
          <div className="mb-6">
            <h3 className="font-medium mb-2">Sub Category</h3>
            <select
              value={selectedSubCategory}
              onChange={(e) => setSelectedSubCategory(e.target.value)}
              className="w-full border rounded-lg p-2"
            >
              {subCategories.map((sub) => (
                <option key={sub}>{sub}</option>
              ))}
            </select>
          </div>

          {/* Price Filter */}
          <div>
            <h3 className="font-medium mb-2">
              Max Price: ${(maxPrice / 100).toFixed(2)}
            </h3>
            <input
              type="range"
              min="0"
              max="100000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>

        {/* Product Grid */}
        <div className="lg:w-3/4">
          <h1 className="text-3xl font-bold mb-8 text-gray-800">
            Shop Products
          </h1>

          {filteredProducts.length === 0 ? (
            <p>No products found.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full object-contain mb-4"
                  />

                  <h2 className="font-semibold text-gray-800 text-sm line-clamp-2">
                    {product.name}
                  </h2>

                  <div className="mt-2">
                    <p className="text-gray-400 line-through text-sm">
                      ${(product.priceCents / 100).toFixed(2)}
                    </p>

                    <p className="text-green-600 font-bold text-lg">FREE 🎉</p>

                    <span className="inline-block mt-1 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      Limited Time Offer
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      addToCart(product);
                      navigate("/cart");
                    }}
                    className="mt-4 w-full bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg transition"
                  >
                    Claim Free Item 😎
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
