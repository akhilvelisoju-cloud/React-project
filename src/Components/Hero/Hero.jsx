import React from "react";
import Image2 from "../../assets/hero/shopping.png";

const Hero = ({ handleOrderPopup }) => {
  return (
    <div className="min-h-[550px] flex justify-center items-center py-12 sm:py-0">
          <div className="container">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              {/* image section */}
              <div data-aos="zoom-in">
                <img
                  src={Image2}
                  alt="Banner img"
                  className="max-w-[400px] h-[350px] w-full mx-auto  object-cover"
                />
              </div>
    
              {/* text details section */}
              <div className="flex flex-col justify-center gap-6 sm:pt-0">
                <h1 data-aos="fade-up" className="text-3xl sm:text-4xl font-bold">
                  upto 50% Off
                </h1>
                <p
                  data-aos="fade-up"
                  className="text-sm text-gray-500 tracking-wide leading-5"
                >
                    Hurry up! Don't miss out on our exclusive winter sale with discounts of up to 50% off on a wide range of products. Whether you're looking to upgrade your wardrobe, enhance your home, or find the perfect gift, now is the time to shop and save big. This limited-time offer is your chance to enjoy incredible savings while stocking up on your favorite items. Shop now and make the most of this fantastic deal before it's gone!
                </p>
                </div>
            </div>
          </div>
        </div>
  );
};

export default Hero;
