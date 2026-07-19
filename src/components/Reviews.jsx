import React from 'react'

export default function Reviews({product}) {
  return (
    <div>
      {product.reviews?.length > 0 && (
        <div className="mt-12">
          <h2 className="mb-6 text-2xl font-bold">Customer Reviews</h2>

          <div className="space-y-6">
            {product.reviews.map((review, index) => (
              <div key={index} className="rounded-xl border p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="font-semibold">{review.reviewerName}</h3>

                  <span>⭐ {review.rating}</span>
                </div>

                <p className="mt-3 text-gray-600">{review.comment}</p>

                <p className="mt-3 text-sm text-gray-400">{review.date}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
