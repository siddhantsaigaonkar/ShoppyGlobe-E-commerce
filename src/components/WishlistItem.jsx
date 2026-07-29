import { Heart, ShoppingCart ,X,Star} from "lucide-react";
import { Link } from "react-router-dom";
import { useDispatch } from "react-redux";

import { addToCart } from "../features/cart/cartSlice";
import { removeFromWishlist } from "../features/wishlist/wishlistSlice";

export default function WishlistItem({ item }) {
  const dispatch = useDispatch();

  const discountedPrice = (
    item.price -
    (item.price * item.discountPercentage) / 100
  ).toFixed(2);

  const moveToCart = () => {
    dispatch(addToCart(item));
    dispatch(removeFromWishlist(item.id));
  };

  return (
    <div className="group overflow-hidden rounded border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl h-fit relative">
      <div className="bg-gray-100">
        <img
          src={item.thumbnail}
          alt={item.title}
          loading="lazy"
          className="mx-auto  h-35 md:h-50 object-contain"
        />
        {/* Discount */}
        <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
          -{Math.round(item.discountPercentage)}%
        </span>
        <button
          onClick={() => dispatch(removeFromWishlist(item.id))}
          className="flex w-fit items-center justify-center gap-2 rounded-lg  border-red-500 py-2 text-red-500 hover:bg-red-500 hover:text-white absolute top-0 right-0 p-2"
        >
          <X size={18} fill="currentColor" />
        </button>
      </div>
      <div className="p-2 h-[170px] md:h-[180px] flex flex-col justify-evenly ">
        <p className="text-gray-500 text-sm">{item.brand}</p>
        <h2 className="mt-1 text-md font-bold line-clamp-1 text-sm">
          {item.title}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 rounded bg-green-100 p-1">
            <Star size={15} className="fill-yellow-400 text-yellow-400" />

            <span className="text-sm font-medium">{item.rating}</span>
          </div>

          <span className="text-sm text-gray-500">({item.stock} left)</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-3">
          <span className=" text-md md:text-xl font-bold text-[#FB4B02]">
            ${discountedPrice}
          </span>

          <span className="text-gray-400 line-through text-sm">${item.price}</span>
        </div>
        <div className="mt-2 flex gap-3">
          <Link
            to={`/product/${item.id}`}
            className="flex-1 rounded border border-[#FB4B02] py-1 text-center text-[#FB4B02]"
          >
            View
          </Link>

          <button
            onClick={moveToCart}
            className="flex-1 rounded bg-[#FB4B02] py-1 text-white"
          >
            <ShoppingCart className="mx-auto" size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
