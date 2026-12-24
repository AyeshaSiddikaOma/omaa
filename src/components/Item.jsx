import React from 'react';

const Item = ({
  image,
  title,
  brand ,
  rating ,
  reviewsCount ,
  price ,
  stockStatus ,
  name,
}) => {
  return (
    <div className="w-full max-w-[368px] bg-white rounded-2xl p-5 shadow-[0_10px_30px_rgba(0,0,0,0.06)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.1)] transition-shadow duration-300 font-sans">
{/* Product Image */}
<div className="relative w-full h-[244px] rounded-xl bg-[#d6b79f] mb-5 overflow-hidden">
  {/* blurred background */}
  <img
    src={image}
    alt=""
    aria-hidden="true"
    className="absolute inset-0 w-full h-full object-cover blur-xl scale-110 opacity-60"
  />

  {/* main image, no crop */}
  <div className="relative w-full h-full flex items-center justify-center">
    <img
      src={image}
      alt={title}
      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
    />
  </div>
</div>

      {/* Title & Star Rating */}
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-[20px] font-medium text-[#484848] leading-tight truncate">
          {name}
        </h3>
        
        {/* 5 Stars */}
        <div className="flex items-center gap-0.5 shrink-0" aria-label={`${rating} out of 5 stars`}>
          {[...Array(5)].map((_, index) => (
            <svg
              key={index}
              className={`w-4 h-4 ${
                index < rating ? "text-[#FCA120]" : "text-gray-300"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
      </div>

      {/* Brand Name */}
      <p className="text-[13px] font-medium text-[#8A8A8A] mt-1">
        {brand}
      </p>

      {/* Customer Reviews */}
      <p className="text-[13px] font-medium text-[#484848] mt-5">
        ({reviewsCount}) Customer Reviews
      </p>

      {/* Price & Stock Status */}
      <div className="flex items-center justify-between mt-5">
        <span className="text-[24px] font-semibold text-[#484848]">
          ${price}
        </span>

        {stockStatus && (
          <span className="text-[13px] font-medium text-[#FF4646]">
            {stockStatus}
          </span>
        )}
      </div>
      
    </div>
  );
};

export default Item;