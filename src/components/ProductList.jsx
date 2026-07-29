import ProductCard from "./ProductCard";
import useProducts from "../hooks/useProducts";
import Loader from "./Loader";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Grid } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/grid";

export default function ProductList() {
  const { products = [], loading, error } = useProducts();

  if (loading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader />
      </div>
    );
  }

  if (error) {
    return <h2 className="text-center text-red-500 text-xl">{error}</h2>;
  }

  return (
    <section className="max-w-7xl mx-auto px-4 py-10">
      <h2 className="mb-8 text-3xl font-bold">Featured Products</h2>

      <Swiper
        modules={[Navigation, Grid]}
        navigation
        spaceBetween={10}
        grid={{
          rows: 2,
          fill: "row",
        }}
        breakpoints={{
          320: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          640: {
            slidesPerView: 2,
            spaceBetween: 10,
          },
          768: {
            slidesPerView: 3,
            spaceBetween: 20,
          },
          1024: {
            slidesPerView: 5,
            spaceBetween: 20,
          },
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="h-auto!">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
