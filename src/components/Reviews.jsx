import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { Star, Quote } from "lucide-react";

import "swiper/css";
import "swiper/css/pagination";

export default function Reviews({ product }) {
  if (!product.reviews?.length) return null;

  return (
    <section className="mt-16">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold">What Our Customers Say</h2>
        <p className="mt-2 text-gray-500">Real reviews from verified buyers</p>
      </div>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={24}
        autoplay={{
          delay: 3000,
          disableOnInteraction: false,
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: {
            slidesPerView: 1,
          },
          768: {
            slidesPerView: 2,
          },
          1024: {
            slidesPerView: 3,
          },
        }}
      >
        {product.reviews.map((review, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full rounded-2xl border border-gray-200 bg-white p-6 shadow-md transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
              {/* Quote Icon */}
              <Quote
                size={40}
                className="absolute right-5 top-5 text-orange-200"
              />

              {/* User */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#FB4B02] text-xl font-bold text-white">
                  {review.reviewerName.charAt(0)}
                </div>

                <div>
                  <h3 className="font-semibold">{review.reviewerName}</h3>

                  <p className="text-sm text-gray-500">Verified Buyer</p>
                </div>
              </div>

              {/* Rating */}
              <div className="mt-5 flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    size={18}
                    className={`${
                      star <= review.rating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                ))}
              </div>

              {/* Review */}
              <p className="mt-5 leading-7 text-gray-600 italic">
                "{review.comment}"
              </p>

              {/* Date */}
              <div className="mt-6 border-t pt-4 text-sm text-gray-400">
                {new Date(review.date).toLocaleDateString("en-US", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}