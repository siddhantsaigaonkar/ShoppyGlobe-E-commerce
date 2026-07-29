import { ShoppingBag, Truck, ShieldCheck, Headphones } from "lucide-react";
import img from "../assets/aboutus.jpg";
import { Link } from "react-router-dom";

export default function AboutUs() {
  const features = [
    {
      icon: <ShoppingBag size={32} className="text-[#fb4b02]" />,
      title: "Wide Product Range",
      description:
        "Browse a diverse collection of high-quality products across multiple categories, all in one place.",
    },
    {
      icon: <Truck size={32} className="text-[#fb4b02]" />,
      title: "Fast Delivery",
      description:
        "We ensure quick and reliable shipping so your orders arrive safely and on time.",
    },
    {
      icon: <ShieldCheck size={32} className="text-[#fb4b02]" />,
      title: "Secure Shopping",
      description:
        "Shop with confidence using our secure checkout process and trusted payment methods.",
    },
    {
      icon: <Headphones size={32} className="text-[#fb4b02]" />,
      title: "24/7 Support",
      description:
        "Our friendly support team is always available to assist you with any questions or concerns.",
    },
  ];

  return (
    <section className="bg-gradient-to-br from-indigo-50 via-white to-sky-50">
      {/* Hero */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-block bg-indigo-100 text-[#fb4b02] px-4 py-1 rounded-full text-sm font-semibold">
            About ShopGlobe
          </span>

          <h1 className="text-4xl md:text-5xl font-bold mt-5 text-gray-900">
            Your Trusted Online Shopping Destination
          </h1>

          <p className="mt-6 text-gray-600 text-lg leading-8">
            ShopGlobe is a modern e-commerce platform designed to make online
            shopping simple, secure, and enjoyable. Discover products from
            multiple categories with a smooth browsing experience, responsive
            design, and fast checkout.
          </p>
        </div>
      </div>

      {/* Our Story */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src={img}
              alt="Shopping"
              className="rounded-2xl shadow-lg w-full h-full object-cover"
            />
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-5">
              Our Mission
            </h2>

            <p className="text-gray-600 leading-8 mb-5">
              Our mission is to provide customers with a seamless shopping
              experience by combining quality products, user-friendly design,
              and reliable service. Whether you're searching for electronics,
              fashion, groceries, beauty products, or home essentials, ShopGlobe
              brings everything together in one convenient place.
            </p>

            <p className="text-gray-600 leading-8">
              Built using React, Redux Toolkit, React Router, Tailwind CSS, and
              the DummyJSON API, ShopGlobe demonstrates modern frontend
              development practices while delivering a clean and intuitive user
              experience.
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Why Choose ShopGlobe?
            </h2>

            <p className="text-gray-600 mt-3">
              Everything you need for a smooth and secure shopping experience.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-indigo-50 rounded-2xl p-8 text-center shadow-sm hover:shadow-lg transition duration-300"
              >
                <div className="flex justify-center mb-5">{item.icon}</div>

                <h3 className="text-xl font-semibold mb-3">{item.title}</h3>

                <p className="text-gray-600 text-sm leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="py-16">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold text-[#fb4b02]">100+</h3>
              <p className="mt-2 text-gray-600">Products</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#fb4b02]">20+</h3>
              <p className="mt-2 text-gray-600">Categories</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#fb4b02]">5K+</h3>
              <p className="mt-2 text-gray-600">Happy Customers</p>
            </div>

            <div>
              <h3 className="text-4xl font-bold text-[#fb4b02]">24/7</h3>
              <p className="mt-2 text-gray-600">Customer Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="bg-[#559e09]">
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white">
            Ready to Explore ShopGlobe?
          </h2>

          <p className="text-indigo-100 mt-4 max-w-2xl mx-auto">
            Start browsing our collection today and discover products that fit
            your lifestyle and needs.
          </p>

          <Link
            to="/all-products"
            className="inline-block mt-8 bg-white text-[#fb4b02] font-semibold px-8 py-3 rounded-xl hover:bg-gray-100 transition"
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
