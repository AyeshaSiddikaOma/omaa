import React from "react";
import blinder from "../assets/blinder.png";
import slider from "../assets/slider.png";
import Button from "./Button";
import Container from "./Container";
const Blinder = () => {
  return (
    <>

<div
  className="flex h-[500px] mt-[150px] bg-greyThree bg-cover bg-center bg-no-repeat"
  style={{ backgroundImage: `url(${slider})` }}
>        <div className="w-[50%]">
        </div>
        <div className=" w-[50%] py-8 ">
           <div className="ms-20 ">
            <h2 className="text-[16px] mt-3 w-full font-normal font-poppins text-greyTwo">
              Women Collection
            </h2>
            <h2 className="text-3xl  sm:text-4xl lg:text-[45px] font-Volkhov text-grey font-normal w-full max-w-111 py-4 lg:w-111">
              {" "}
              Peaky Blinders
            </h2>
            <a href="#">DESCRIPTION</a>
            <p className="text-[16px] py-3 leading-[20px] font-normal font-poppins text-greyTwo w-128.75">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Scelerisque du is ultrices sollicitudin aliquam sem. Scelerisque
              duis ultrices sollicitudin. Lorem ipsum dolor sit amet,
              consectetur adipiscing elit. Scelerisque duis.
            </p>
            <div className="">
              <div className="flex">
                <span>Size</span>
                <span>M</span>
              </div>
              <h3 className="font-medium font-poppins text-black text-[42px]">
                <span>$</span>1000
              </h3>
            </div>
<div className="">

            <Button text="Buy Now" />
</div>
          </div> 
        </div>
      </div>
    </>
  );
};

export default Blinder;
