import React, { memo } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";

 function ProductCard({ product }) {
  const dispatch = useDispatch();

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="group overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl h-[390px]">
      {/* Image */}
      <div className="relative bg-gray-100">
        <img
          loading="lazy"
          src={product.thumbnail}
          alt={product.title}
          className="mx-auto h-50 w-full object-contain transition duration-500 group-hover:scale-105"
        />

        {/* Discount */}
        <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>

        {/* Wishlist */}
        <button className="absolute right-3 top-3 rounded-full bg-white p-2 shadow hover:bg-[#FB4B02] hover:text-white">
          <Heart size={18} />
        </button>
      </div>

      {/* Content */}
      <div className="flex h-[190px] flex-col px-2 justify-evenly">
        {/* Brand */}
        <p className="text-sm text-gray-500">{product.brand}</p>

        {/* Title */}
        <h3 className=" text-md font-semibold line-clamp-1 ">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded bg-green-100 px-2 py-1">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />

            <span className="text-sm font-medium">{product.rating}</span>
          </div>

          <span className="text-sm text-gray-500">({product.stock} left)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className="text-xl font-bold text-[#FB4B02]">
            ${discountedPrice}
          </span>

          <span className="text-gray-400 line-through">${product.price}</span>
        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-3">
          <Link
            to={`/product/${product.id}`}
            className="rounded-lg border border-[#FB4B02] py-1 text-center font-medium text-[#FB4B02] transition hover:bg-[#FB4B02] hover:text-white"
          >
            View
          </Link>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#FB4B02] py-1 font-medium text-white transition hover:bg-orange-700"
          >
            <ShoppingCart size={18} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);