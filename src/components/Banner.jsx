import React from "react";
import banner1 from "../assets/banner.png";
import mobileBanner1 from "../assets/mobileBanner1.png";
import tabletBanner from "../assets/tabletBanner.png";

export default function Banner() {
  return (
    <div>


      <div className="block md:hidden w-full h-[450] overflow-hidden">
        <img
          src={mobileBanner1}
          alt="ShoppyGlobe Banner"
          className="block md:hidden h-fit w-full aspect-4/5 object-cover"
        />
      </div>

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
