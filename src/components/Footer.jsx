import {
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-950 text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        {/* Logo */}
        <div>
          <h2 className="text-3xl font-bold text-[#FB4B02]">ShoppyGlobe</h2>

          <p className="mt-5 leading-7 text-gray-400">
            Discover quality products at unbeatable prices. Fast delivery,
            secure payments and hassle-free shopping.
          </p>

          <div className="mt-6 flex gap-4">
            <a
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-[#FB4B02] hover:text-white"
            >
              <FaFacebookF size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-[#FB4B02] hover:text-white"
            >
              <FaInstagram size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-[#FB4B02] hover:text-white"
            >
              <FaTwitter size={20} />
            </a>

            <a
              href="#"
              className="rounded-full bg-gray-800 p-3 transition hover:bg-[#FB4B02] hover:text-white"
            >
              <FaLinkedinIn size={20} />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-white">Quick Links</h3>

          <ul className="space-y-3">
            <li>
              <Link to="/" className="transition hover:text-[#FB4B02]">
                Home
              </Link>
            </li>

            <li>
              <Link to="/about-us" className="transition hover:text-[#FB4B02]">
                About Us
              </Link>
            </li>

            <li>
              <Link to="/cart" className="transition hover:text-[#FB4B02]">
                Cart
              </Link>
            </li>

            <li>
              <Link to="/checkout" className="transition hover:text-[#FB4B02]">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-white">
            Customer Support
          </h3>

          <ul className="space-y-3">
            <li className="hover:text-[#FB4B02] cursor-pointer">FAQs</li>

            <li className="hover:text-[#FB4B02] cursor-pointer">
              Shipping Policy
            </li>

            <li className="hover:text-[#FB4B02] cursor-pointer">
              Return Policy
            </li>

            <li className="hover:text-[#FB4B02] cursor-pointer">
              Privacy Policy
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="mb-5 text-xl font-semibold text-white">Contact Us</h3>

          <div className="space-y-5">
            <div className="flex gap-3">
              <MapPin className="text-[#FB4B02]" />
              <p>Pune, Maharashtra, India</p>
            </div>

            <div className="flex gap-3">
              <Phone className="text-[#FB4B02]" />
              <p>+91 98765 43210</p>
            </div>

            <div className="flex gap-3">
              <Mail className="text-[#FB4B02]" />
              <p>support@shoppyglobe.com</p>
            </div>
          </div>
        </div>
      </div>

    </footer>
  );
}
