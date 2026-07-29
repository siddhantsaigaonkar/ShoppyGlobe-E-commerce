import React from "react";

export default function Specification({ product }) {
  return (
    <section className="mt-12">
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg">
        {/* Header */}
        <div className="border-b border-gray-200 bg-gradient-to-r from-[#FB4B02] to-orange-500 px-6 py-4">
          <h2 className="text-2xl font-bold text-white">
            Product Specifications
          </h2>
        </div>

        {/* Specifications */}
        <div className="grid grid-cols-2 text-sm">
          <div className="flex flex-col md:flex-row items-center justify-between border-b border-r border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Brand</span>
            <span className="font-medium">{product.brand}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Category</span>
            <span className="font-medium capitalize">{product.category}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-b border-r border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Weight</span>
            <span className="font-medium">{product.weight} g</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Minimum Order</span>
            <span className="font-medium">{product.minimumOrderQuantity}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-b border-r border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
          
              <span className="font-semibold text-gray-600">Warranty</span>
              <span className="font-medium">{product.warrantyInformation}</span>
         
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-b border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Shipping</span>
            <span className="font-medium">{product.shippingInformation}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between border-r border-gray-200 px-2 md:px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Return Policy</span>
            <span className="font-medium">{product.returnPolicy}</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-between px-6 py-5 hover:bg-orange-50 transition">
            <span className="font-semibold text-gray-600">Availability</span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
              {product.availabilityStatus}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
