import React from "react";
import banner1 from "../assets/banner1.png";
import mobileBanner1 from "../assets/mobileBanner1.png";
import tabletBanner from "../assets/tabletBanner.png";

export default function Banner() {
  return (
    <div>
      <img
        src={mobileBanner1}
        alt="Mobile Banner"
        className="block md:hidden w-full h-[450px] sm:h-[450px] object-cover"
      />

      <img
        src={tabletBanner}
        alt="Tablet Banner"
        className="hidden md:block lg:hidden w-full object-cover"
      />

      <img
        src={banner1}
        alt="Desktop Banner"
        className="hidden lg:block w-full object-cover"
      />
    </div>
  );
}
