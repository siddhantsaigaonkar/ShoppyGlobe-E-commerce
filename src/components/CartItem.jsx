import { Trash2 } from "lucide-react";
import { useDispatch } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from "../features/cart/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  const discountedPrice = (
    item.price -
    (item.price * item.discountPercentage) / 100
  ).toFixed(2);

  return (
    <div className="group rounded-2xl border border-gray-200 bg-white p-2 md:p-3 shadow-sm transition-all duration-300 hover:shadow-lg">
      <div className="flex flex-row gap-2 md:flex-row">
        {/* Image */}

        <div className="relative flex  w-1/2 items-center justify-center  rounded-xl bg-gray-100 md:w-44">
          <img
            src={item.thumbnail}
            alt={item.title}
            loading="lazy"
            className="h-32 object-contain transition duration-300 "
          />

          <span className="absolute left-3 top-3 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            -{Math.round(item.discountPercentage)}%
          </span>
        </div>

        {/* Content */}

        <div className="flex flex-1 flex-col justify-between relative">
          <div>
            <p className="text-sm text-gray-500">{item.brand}</p>

            <h2 className="mt-1 text-sm md:text-xl font-bold">{item.title}</h2>

            <div className="mt-1 md:mt-4 flex items-center gap-3">
              <span className="text-xl font-bold text-[#FB4B02]">
                ${discountedPrice}
              </span>

              <span className="text-gray-400 line-through text-sm">
                ${item.price}
              </span>
            </div>
          </div>
          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="flex items-center gap-2 rounded-lg  font-medium text-red-500 transition  w-fit absolute right-0"
          >
            <Trash2 size={18} />
          </button>

          {/* Bottom */}

          <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            {/* Quantity */}

            <div className="flex w-fit items-center overflow-hidden rounded-lg border border-[#FB4B02]">
              <button
                onClick={() => dispatch(decreaseQuantity(item.id))}
                className="px-2 py-1 text-lg transition hover:bg-[#FB4B02] hover:text-white"
              >
                −
              </button>

              <span className="border-x px-3 py-1 font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => dispatch(increaseQuantity(item.id))}
                className="px-2 py-1 text-lg transition hover:bg-[#FB4B02] hover:text-white"
              >
                +
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
