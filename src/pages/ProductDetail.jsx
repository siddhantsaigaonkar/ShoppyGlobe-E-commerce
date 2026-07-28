

import { ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { addToCart } from "../features/cart/cartSlice";
import Loader from "../components/Loader";
import Specification from "../components/Specification";
import Reviews from "../components/Reviews";
import useProducts from "../hooks/useProducts";

export default function ProductDetail() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { products, loading, error } = useProducts();

  // Find the product whose id matches the URL parameter
  const product = products.find((item) => item.id === Number(id));

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen items-center justify-center text-red-500">
        {error}
      </div>
    );
  }

  if (!product) {
    return (
      <div className="flex h-screen items-center justify-center">
        Product Not Found
      </div>
    );
  }

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="mx-auto max-w-7xl px-5 py-5">
      <div className="grid gap-10 lg:grid-cols-2">
        {/* IMAGE */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-lg">
          <div className="flex items-center justify-center rounded-xl bg-gradient-to-br from-gray-50 to-gray-100 p-6">
            <img
              src={product.thumbnail}
              alt={product.title}
              className="h-[260px] w-full object-contain transition-transform duration-300 hover:scale-105 md:h-[400px]"
            />
          </div>
        </div>

        {/* DETAILS */}
        <div className="space-y-4 md:space-y-5">
          <p className="text-sm text-gray-500">{product.brand}</p>

          <h1 className="text-4xl font-bold">{product.title}</h1>

          {/* Rating */}
          <div className="flex items-center gap-2">
            <Star size={20} className="fill-yellow-400 text-yellow-400" />
            <span>{product.rating}</span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-4">
            <span className="text-4xl font-bold text-[#FB4B02]">
              ${discountedPrice}
            </span>

            <span className="text-xl text-gray-400 line-through">
              ${product.price}
            </span>

            <span className="rounded bg-red-500 px-3 py-1 text-white">
              {Math.round(product.discountPercentage)}% OFF
            </span>
          </div>

          {/* Stock */}
          <p className="font-medium text-green-600">
            ✓ {product.stock} Items Left
          </p>

          {/* Category */}
          <p>
            <span className="font-semibold">Category :</span> {product.category}
          </p>

          {/* Description */}
          <p className="leading-8 text-gray-600">{product.description}</p>

          {/* Buttons */}
          <div className="flex gap-4">
            <button
              onClick={() => dispatch(addToCart(product))}
              className="flex items-center gap-2 rounded-lg bg-[#FB4B02] px-8 py-3 text-white"
            >
              <ShoppingCart />
              Add To Cart
            </button>

            <button className="rounded-lg border border-[#FB4B02] px-8 py-3 text-[#FB4B02]">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      <Specification product={product} />
      <Reviews product={product} />
    </div>
  );
}