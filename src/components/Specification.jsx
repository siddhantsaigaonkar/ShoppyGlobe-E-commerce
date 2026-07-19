import React from 'react'

export default function Specification({ product }) {
  return (
    <div>
      <div className="mt-12 rounded-xl border p-6 shadow-sm">
        <h2 className="mb-6 text-2xl font-bold">Specifications</h2>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Brand</span>
            <span>{product.brand}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Category</span> 
            <span>{product.category}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Weight</span>
            <span>{product.weight} g</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Minimum Order</span>
            <span>{product.minimumOrderQuantity}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Warranty</span>
            <span>{product.warrantyInformation}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Shipping</span>
            <span>{product.shippingInformation}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Return Policy</span>
            <span>{product.returnPolicy}</span>
          </div>

          <div className="flex justify-between border-b pb-2">
            <span className="font-semibold">Availability</span>
            <span>{product.availabilityStatus}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
