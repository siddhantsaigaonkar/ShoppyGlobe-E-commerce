import SearchBar from "../components/SearchBar";
import ProductCard from "../components/ProductCard";
import Loader from "../components/Loader";
import useProducts from "../hooks/useProducts";
import { useSelector } from "react-redux";

export default function AllProduct() {
  const { products, loading } = useProducts();

  const searchTerm = useSelector((state) => state.search.searchTerm);

  const filteredProducts = products.filter((product) => {
    const keyword = searchTerm.toLowerCase();

    return (
      product.title.toLowerCase().includes(keyword) ||
      product.brand?.toLowerCase().includes(keyword) ||
      product.category.toLowerCase().includes(keyword)
    );
  });

  if (loading) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <Loader />
      </div>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
  
      <div className="text-center mb-10">
        <h1 className="text-4xl font-bold text-gray-900">All Products</h1>

        <p className="mt-3 text-gray-600 max-w-2xl mx-auto">
          Discover our complete collection of high-quality products. Browse by
          category or use the search bar to quickly find the items you're
          looking for.
        </p>
      </div>

      <SearchBar />

      <p className="mt-4 mb-6 text-gray-600">
        {filteredProducts.length} Products Found
      </p>

      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 md:gap-6">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="text-center text-gray-500 text-lg py-20">
          No products found.
        </div>
      )}
    </section>
  );
}
