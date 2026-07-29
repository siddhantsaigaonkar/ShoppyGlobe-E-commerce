import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import CartItem from "../components/CartItem";

export default function Cart() {
  const cartItems = useSelector((state) => state.cart.items);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      (item.price - (item.price * item.discountPercentage) / 100) *
        item.quantity,
    0,
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0,
  );

  if (cartItems.length === 0) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center">
        <h1 className="text-3xl font-bold">🛒 Your Cart is Empty</h1>

        <Link to="/" className="mt-6 rounded bg-[#FB4B02] px-6 py-3 text-white">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (


    <div className="mx-auto max-w-7xl px-4 py-10">
      {/* Header */}

      <div className="mb-3 flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-4xl font-bold">Shopping Cart</h1>

          <p className="mt-2 text-gray-500">
            {totalItems} item{totalItems > 1 ? "s" : ""} in your cart
          </p>
        </div>

        <Link
          to="/"
          className="rounded-lg border border-[#FB4B02] px-6 py-3 font-medium text-[#FB4B02] transition hover:bg-[#FB4B02] hover:text-white"
        >
          Continue Shopping
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Cart Items */}

        <div className="space-y-6 lg:col-span-2">
          {cartItems.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>

        {/* Order Summary */}

        <div className="sticky top-24 h-fit rounded-2xl border border-gray-200 bg-white p-3 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold">Order Summary</h2>

          <div className="space-y-5">
            <div className="flex justify-between">
              <span className="text-gray-600">Total Items</span>

              <span className="font-semibold">{totalItems}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Subtotal</span>

              <span className="font-semibold">${subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span className="text-gray-600">Shipping</span>

              <span className="font-semibold text-green-600">FREE</span>
            </div>

            <div className="rounded-lg bg-orange-50 p-4">
              <div className="flex justify-between text-xl font-bold">
                <span>Total</span>

                <span className="text-[#FB4B02]">${subtotal.toFixed(2)}</span>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-5 block rounded-xl bg-[#FB4B02] py-3 text-center text-lg font-semibold text-white transition hover:bg-orange-600"
            >
              Proceed To Checkout
            </Link>

            <div className="rounded-xl border bg-gray-50 p-3">
              <p className="text-sm text-gray-600">
                🚚 Free Shipping on all orders
              </p>

              <p className="mt-2 text-sm text-gray-600">🔒 Secure Checkout</p>

              <p className="mt-2 text-sm text-gray-600">↩️ Easy Returns</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
