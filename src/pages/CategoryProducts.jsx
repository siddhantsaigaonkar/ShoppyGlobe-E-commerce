import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { NavLink } from "react-router-dom";

export default function CategoryProducts() {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);

useEffect(() => {
  async function fetchData() {
    try {
      // Fetch products of selected category
      const productRes = await fetch(
        `https://dummyjson.com/products/category/${categoryName}`,
      );

      const productData = await productRes.json();
      setProducts(productData.products);

      // Fetch all categories
      const categoryRes = await fetch(
        "https://dummyjson.com/products/categories",
      );

      const categoryData = await categoryRes.json();
      setCategories(categoryData);
    } catch (error) {
      console.log(error);
    }
  }

  fetchData();
}, [categoryName]);

  return (
    <div className="">
      <div className="flex items-start py-11 w-full max-w-[1400px] mx-auto">
        <div className="w-1/4 rounded bg-[#f3f3f3] p-4 space-y-3">
          {/* <h1 className="bg-white rounded p-3 flex justify-center">
            All Products
          </h1> */}
          <div>
            <div className="bg-white rounded p-3 flex justify-center">
              Categories
            </div>
            <div className="mt-3 space-y-2">
              {categories.map((category) => (
                <NavLink
                  key={category.slug}
                  to={`/category/${category.slug}`}
                  className={({ isActive }) =>
                    `block rounded-md p-2 transition ${
                      isActive
                        ? "bg-[#FB4B02] text-white"
                        : "bg-white hover:bg-orange-100"
                    }`
                  }
                >
                  {category.name}
                </NavLink>
              ))}
            </div>
          </div>
          <div></div>
        </div>

        <div
          className="grid gap-6 px-4 w-full
grid-cols-2
sm:grid-cols-2
md:grid-cols-3
lg:grid-cols-4
xl:grid-cols-4"
        >
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
}
