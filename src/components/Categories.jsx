import { useEffect, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        // Get all categories
        const res = await fetch("https://dummyjson.com/products/categories");
        const data = await res.json();

        // Take first 6 categories
        const firstSix = data.slice(0, 6);

        // Fetch one product from each category
        const categoriesWithImages = await Promise.all(
          firstSix.map(async (category) => {
            const productRes = await fetch(
              `https://dummyjson.com/products/category/${category.slug}?limit=1`,
            );

            const productData = await productRes.json();

            return {
              ...category,
              image: productData.products[0]?.thumbnail,
            };
          }),
        );

        setCategories(categoriesWithImages);
      } catch (error) {
        console.log(error);
      }
    };

    fetchCategories();
  }, []);


  //

  const bgColors = [
    "bg-gradient-to-br from-pink-200 to-pink-50",
    "bg-gradient-to-br from-blue-200 to-blue-50",
    "bg-gradient-to-br from-green-200 to-green-50",
    "bg-gradient-to-br from-yellow-200 to-yellow-50",
    "bg-gradient-to-br from-purple-200 to-purple-50",
    "bg-gradient-to-br from-orange-200 to-orange-50",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h2 className="text-3xl font-bold mb-6 font-cormorant">
        Explore ShoppyGlobe Collections
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {categories.map((category, index) => (
          <Link
            to={`/category/${category.slug}`}
            key={category.slug}
            className={` rounded-xl text-center shadow hover:shadow-lg transition h-[200px] flex hover:-translate-y-1 ${bgColors[index]}`}
          >
            <div className="w-1/2 flex flex-col justify-around">
              <h3 className="font-semibold text-xl">{category.name}</h3>
              <div className="flex justify-center">
                <div className="w-8 h-8 rounded-full flex justify-center items-center bg-black">
                  <ArrowUpRight width={20} height={20} className="text-white" />
                </div>
              </div>
            </div>

            <div className="flex">
              <img
                src={category.image}
                alt={category.name}
                className="w-48 h-48 mx-auto object-contain h-full"
              />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}