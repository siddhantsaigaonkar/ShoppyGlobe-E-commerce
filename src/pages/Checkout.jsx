import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { clearCart } from "../features/cart/cartSlice";
import { useNavigate } from "react-router-dom";

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const cartItems = useSelector((state) => state.cart.items);

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce(
    (total, item) =>
      total +
      (item.price - (item.price * item.discountPercentage) / 100) *
        item.quantity,
    0,
  );

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setOrderPlaced(true);

    dispatch(clearCart());

    setTimeout(() => {
      navigate("/");
    }, 2000);
  };

  if (orderPlaced) {
    return (
      <div className="flex min-h-[80vh] items-center justify-center bg-gray-50 px-4">
        <div className="max-w-md rounded-3xl bg-white p-10 text-center shadow-xl">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-green-100">
            <span className="text-5xl">✅</span>
          </div>

          <h2 className="text-3xl font-bold text-green-700">Order Placed!</h2>

          <p className="mt-3 text-gray-600">
            Thank you for shopping with us. Your order has been confirmed.
          </p>

          <p className="mt-6 text-sm text-gray-500">Redirecting to Home...</p>
        </div>
      </div>
    );
  }

return (
  <div className="bg-gray-50 py-10">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <h1 className="mb-8 text-3xl font-bold text-gray-800">Checkout</h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Side */}
        <form
          onSubmit={handleSubmit}
          className="space-y-6 rounded-md bg-white p-6 shadow-md lg:col-span-2"
        >
          <h2 className="text-2xl font-semibold">Shipping Details</h2>

          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label className="mb-2 block font-medium">Full Name</label>

              <input
                required
                name="fullName"
                onChange={handleChange}
                placeholder="John Doe"
                // className="w-full rounded-lg border px-4 py-3 outline-none transition focus:border-orange-500"
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Email</label>

              <input
                required
                type="email"
                name="email"
                onChange={handleChange}
                placeholder="john@gmail.com"
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">Phone</label>

              <input
                required
                name="phone"
                onChange={handleChange}
                placeholder="+91 9876543210"
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">City</label>

              <input
                required
                name="city"
                onChange={handleChange}
                placeholder="Mumbai"
                className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block font-medium">Address</label>

            <textarea
              required
              rows="4"
              name="address"
              onChange={handleChange}
              placeholder="Enter your complete address..."
              className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
            />
          </div>

          <div className="md:w-1/2">
            <label className="mb-2 block font-medium">Pincode</label>

            <input
              required
              name="pincode"
              onChange={handleChange}
              placeholder="400001"
              className="mt-2 w-full rounded-xl border border-gray-300 p-3 outline-none focus:border-orange-500 transition"
            />
          </div>

          <button
            type="submit"
            className="w-full rounded-sm bg-[#FB4B02] py-4 text-lg font-semibold text-white transition hover:bg-orange-600"
          >
            Place Order
          </button>
        </form>

        {/* Right Side */}
        <div className="h-fit rounded-md bg-white p-6 shadow-md lg:sticky lg:top-24">
          <h2 className="mb-6 text-2xl font-semibold">Order Summary</h2>

          <div className="space-y-5">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between border-b pb-4"
              >
                <div>
                  <p className="font-medium text-gray-800">{item.title}</p>

                  <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                </div>

                <p className="font-semibold">
                  $
                  {(
                    (item.price -
                      (item.price * item.discountPercentage) / 100) *
                    item.quantity
                  ).toFixed(2)}
                </p>
              </div>
            ))}

            <div className="space-y-3 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>

                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>

                <span className="font-semibold text-green-600">FREE</span>
              </div>

              <div className="flex justify-between">
                <span>Tax</span>

                <span>$0.00</span>
              </div>

              <hr />

              <div className="flex justify-between text-2xl font-bold">
                <span>Total</span>

                <span className="text-[#FB4B02]">${subtotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
); 
}
