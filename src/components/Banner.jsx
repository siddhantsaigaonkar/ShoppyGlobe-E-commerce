import React from "react";
import banner1 from "../assets/banner.png";
import mobilebanner from "../assets/mobilebanner.png";
import tabletBanner from "../assets/tabletBanner.png";

export default function Banner() {
  return (
    <div>


      <div className="block md:hidden w-full h-[420px] overflow-hidden">
        <img
          src={mobilebanner}
          alt="ShoppyGlobe Banner"
          className="block md:hidden h-full w-full object-cover object-top"
          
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
