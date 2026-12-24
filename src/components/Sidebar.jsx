import React from "react";

const Sidebar = ({ setPrice, price }) => {
  return (
    <>
      <div className="w-82.5">
        <h2 className="text-[30px] font-Volkhov text-black">Filters</h2>

        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Sizes</h2>
          <div className="flex flex-wrap  gap-x-3 w-[150px]">
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              S
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              M
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              L
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              xl
            </h2>
          </div>
        </div>
        {/* colors */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Colors</h2>
          <div className="flex mt-2 flex-col">
            <div className="flex gap-x-1">
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF6C6C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF7629] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FFF06C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#9BFF6C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CFF9E] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CFFDC] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CB9FF] "></div>
            </div>
            <div className="flex gap-x-1 mt-2">
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CF6FF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CA7FF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6C7BFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#8A6CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#B66CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FC6CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF6C6C] "></div>
            </div>
          </div>
        </div>
        {/* Prices */}
     {/* Prices */}
<div className="mt-10">
  <h2 className="text-[18px] font-Volkhov text-black">Prices</h2>

  <div className="mt-4 flex flex-col gap-2">

    <h2
      onClick={() => setPrice("0-50")}
      className={`cursor-pointer ${
        price === "0-50" ? "text-black" : "text-greyTwo"
      }`}
    >
      0-50
    </h2>

    <h2
      onClick={() => setPrice("50-150")}
      className={`cursor-pointer ${
        price === "50-150" ? "text-black" : "text-greyTwo"
      }`}
    >
      50-150
    </h2>

    <h2
      onClick={() => setPrice("150-200")}
      className={`cursor-pointer ${
        price === "150-200" ? "text-black" : "text-greyTwo"
      }`}
    >
      150-200
    </h2>

    <h2
      onClick={() => setPrice("200-250")}
      className={`cursor-pointer ${
        price === "200-250" ? "text-black" : "text-greyTwo"
      }`}
    >
      200-250
    </h2>

  </div>
</div>

        {/* Brands */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Brands</h2>
          <div className="flex gap-x-4 mt-5">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Minimog
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Retrolie
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Brook
            </h2>
          </div>
          <div className="flex gap-x-4">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Learts
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Vagabond
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Abby
            </h2>
          </div>
        </div>

        {/* collections */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Tags</h2>

          <div className="flex gap-x-3 mt-5">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Fashion
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Hats{" "}
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Belt{" "}
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Bags{" "}
            </h2>
          </div>
          <div className="flex gap-x-4">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Denim{" "}
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Vagabond
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Snacker{" "}
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Bags{" "}
            </h2>
          </div>
          <div className="flex gap-x-4">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Sunglasses{" "}
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Sunglasses
            </h2>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
