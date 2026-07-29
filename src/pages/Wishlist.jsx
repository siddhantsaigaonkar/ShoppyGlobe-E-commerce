import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import WishlistItem from "../components/WishlistItem";

export default function Wishlist() {
  const wishlist = useSelector((state) => state.wishlist.items);

  if (wishlist.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <h1 className="text-4xl font-bold">❤️ Wishlist is Empty</h1>

        <p className="mt-3 text-gray-500">Save your favourite products here.</p>

        <Link
          to="/"
          className="mt-6 rounded-lg bg-[#FB4B02] px-8 py-3 text-white"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-2 py-10">
      <h1 className="mb-5 text-4xl font-bold">My Wishlist</h1>

      <div className="grid gap-2 md:gap-3 grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {wishlist.map((item) => (
          <WishlistItem key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
