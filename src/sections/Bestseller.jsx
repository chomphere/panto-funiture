import React from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import leftArrow from "../assets/images/arrow-left.png";
import rightArrow from "../assets/images/arrow-right.png";
import cartIcon from "../assets/images/cart-white.png";

import product1 from "../assets/images/best1.png";
import product2 from "../assets/images/best2.png";
import product3 from "../assets/images/best3.png";
import product4 from "../assets/images/best4.png";

export default function BestSelling() {
  const settings = {
    dots: false,
    infinite: false,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    nextArrow: <SampleNextArrow />,
    prevArrow: <SamplePrevArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <section className="py-24 bg-light">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* TITLE + ARROWS */}
        <div className="flex items-center justify-between">
          <h2 className="text-[48px] font-bold text-dark font-gilroy">
            Best Selling Products
          </h2>
        </div>

        {/* CATEGORY FILTER BAR — EXACT FROM FIGMA */}
        <div
          className="w-[348px] h-[57px] bg-white rounded-[44px] mx-auto mt-10
                        flex items-center justify-between px-6 shadow-sm"
        >
          <button className="text-dark font-medium text-[18px]">Chair</button>
          <button className="text-grey font-medium text-[18px]">Bed</button>
          <button className="text-grey font-medium text-[18px]">Sofa</button>
          <button className="text-grey font-medium text-[18px]">Lamp</button>
        </div>

        {/* PRODUCT CARDS — SMALLER WIDTH LIKE FIGMA */}
        <div className="w-full p-6 slider-container">
          <Slider {...settings}>
            {/* CARD TEMPLATE */}
            {[product1, product2, product3, product4].map((item, i) => (
              <div className="px-2 py-4">
                <div
                  key={item}
                  className=" h-[492px] bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] p-6 flex flex-col justify-between"
                >
                  {/* IMAGE */}
                  <img src={item} className="w-full h-[240px] object-contain" />

                  {/* CATEGORY */}
                  <p className="text-grey text-[14px] mt-4">Chair</p>

                  {/* NAME */}
                  <h3 className="text-[22px] font-semibold text-dark mt-1 font-gilroy leading-tight">
                    {i === 0
                      ? "Sakarias Armchair"
                      : i === 1
                      ? "Baltsar Chair"
                      : i === 2
                      ? "Anjay Chair"
                      : "Nyantuy Chair"}
                  </h3>

                  {/* PRICE + ADD BUTTON */}
                  <div className="flex items-center justify-between mt-6">
                    <p className="text-[22px] font-bold text-dark">$392</p>

                    <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                      <img src={cartIcon} className="w-12" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <div className="px-2 py-4">
              <div
                key={product1}
                className=" h-[492px] bg-white rounded-2xl shadow-[0_10px_25px_rgba(0,0,0,0.08)] p-6 flex flex-col justify-between"
              >
                {/* IMAGE */}
                <img
                  src={product1}
                  className="w-full h-[240px] object-contain"
                />

                {/* CATEGORY */}
                <p className="text-grey text-[14px] mt-4">Chair</p>

                {/* NAME */}
                <h3 className="text-[22px] font-semibold text-dark mt-1 font-gilroy leading-tight">
                  {"Nyantuy Chair"}
                </h3>

                {/* PRICE + ADD BUTTON */}
                <div className="flex items-center justify-between mt-6">
                  <p className="text-[22px] font-bold text-dark">$392</p>

                  <button className="w-12 h-12 bg-black rounded-full flex items-center justify-center">
                    <img src={cartIcon} className="w-12" />
                  </button>
                </div>
              </div>
            </div>
          </Slider>
        </div>

        {/* VIEW ALL — BELOW THE IMAGES (PDF ACCURATE) */}
        <div className="mt-10 text-center">
          <button className="text-[18px] font-gilroy font-medium text-accent">
            View All
          </button>
        </div>
      </div>
    </section>
  );
}

function SampleNextArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute right-0 top-1/2 transform -translate-y-1/2 bg-transparent w-12 h-12 flex items-center justify-center rounded-full cursor-pointer"
      onClick={onClick}
    >
      <img src={rightArrow} className="w-12" />
    </div>
  );
}

function SamplePrevArrow(props) {
  const { onClick } = props;
  return (
    <div
      className="absolute left-0 top-1/2 transform -translate-y-1/2 bg-white w-12 h-12 flex items-center justify-center rounded-full cursor-pointer z-10"
      onClick={onClick}
    >
      <img src={leftArrow} className="w-12" />
    </div>
  );
}
