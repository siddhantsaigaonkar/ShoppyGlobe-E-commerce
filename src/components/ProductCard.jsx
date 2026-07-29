import React, { memo } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import { useSelector } from "react-redux";
import { toggleWishlist } from "../features/wishlist/wishlistSlice";

 function ProductCard({ product }) {
   const dispatch = useDispatch();
   const wishlist = useSelector((state) => state.wishlist.items);

   const isWishlisted = wishlist.some((item) => item.id === product.id);

  const handleAddToCart = () => {
    dispatch(addToCart(product));
  };

  const discountedPrice = (
    product.price -
    (product.price * product.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="group overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl">
      {/* Image */}
      <div className="relative bg-gray-100">
        <img
          loading="lazy"
          src={product.thumbnail}
          alt={product.title}
          className="mx-auto h-35 md:h-50 w-full object-contain transition duration-500 group-hover:scale-105"
        />

        {/* Discount */}
        <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          -{Math.round(product.discountPercentage)}%
        </span>

        {/* Wishlist */}
        <button
          onClick={() => dispatch(toggleWishlist(product))}
          className={`absolute right-3 top-3 rounded-full p-2 shadow transition
  ${
    isWishlisted
      ? "bg-red-500 text-white"
      : "bg-white hover:bg-red-500 hover:text-white"
  }`}
        >
          <Heart size={18} className={isWishlisted ? "fill-white" : ""} />
        </button>
      </div>

      {/* Content */}
      <div className="flex h-[160px] md:h-[190px] flex-col px-2 justify-evenly">
        {/* Brand */}
        <p className="text-sm text-gray-500">{product.brand}</p>

        {/* Title */}
        <h3 className="text-sm md:text-md font-semibold line-clamp-1 ">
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
          <span className=" text-md md:text-xl font-bold text-[#FB4B02]">
            ${discountedPrice}
          </span>

          <span className="text-gray-400 line-through text-sm">
            ${product.price}
          </span>
        </div>

        {/* Buttons */}

        <div className="grid grid-cols-2 gap-1 md:gap-2">
          <Link
            to={`/product/${product.id}`}
            className="rounded-sm border border-[#FB4B02] py-1 px-2 text-center font-medium text-[#FB4B02] transition hover:bg-[#FB4B02] hover:text-white"
          >
            View
          </Link>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center gap-1 rounded-sm bg-[#FB4B02] py-1 px-2 font-medium text-white transition hover:bg-orange-700"
          >
            <ShoppingCart size={16} />
            Add
          </button>
        </div>
      </div>
    </div>
  );
}

export default memo(ProductCard);