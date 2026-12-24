
import { useEffect, useState } from "react";
import * as ReactSlick from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import oma from "../assets/oma.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";
import image4 from "../assets/Image4.png";

const Slider =
  ReactSlick.default?.default || ReactSlick.default || ReactSlick;

const ArrowButton = ({ onClick, direction }) => (
  <button
    type="button"
    onClick={onClick}
    className={`absolute top-70 z-50 cursor-pointer
      flex h-9 w-9 sm:h-11 sm:w-11
      -translate-y-1/2 items-center justify-center
      rounded-full bg-white text-2xl shadow-xl
      transition-all duration-300 hover:bg-grey hover:text-white
      ${
        direction === "next"
          ? "right-2 lg:right-200"
          : "left-2 lg:-left-16"
      }`}
  >
    {direction === "next" ? "›" : "‹"}
  </button>
);

function Slide() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(1);

  const slides = [oma, image2, image3, image4];

  useEffect(() => {
    const updateSlidesToShow = () => {
      if (window.innerWidth <= 640) {
        setSlidesToShow(1);
      } else if (window.innerWidth <= 1024) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(3);
      }
    };

    updateSlidesToShow();

    window.addEventListener("resize", updateSlidesToShow);

    return () => {
      window.removeEventListener("resize", updateSlidesToShow);
    };
  }, []);

  const settings = {
    dots: true,
    arrows: true,
    infinite: true,
    speed: 500,
    slidesToShow: slidesToShow,
    slidesToScroll: 1,

    beforeChange: (current, next) => {
      setActiveSlide(next % slides.length);
    },

    prevArrow: <ArrowButton direction="prev" />,
    nextArrow: <ArrowButton direction="next" />,

    customPaging: (i) => (
      <button className="custom-dot">{i + 1}</button>
    ),

    appendDots: (dots) => (
      <div>
        <ul className="custom-dots">{dots}</ul>
      </div>
    ),
  };

  return (
    <div className="slider-container relative mx-auto w-full overflow-visible py-10">
      <Slider {...settings}>
        {slides.map((image, index) => (
          <div key={index} className="px-1 sm:px-2">
            <div
              className={`mx-auto h-64 overflow-hidden shadow-md transition-all duration-500 sm:h-80 lg:mx-0 lg:h-87.5 ${
                index === activeSlide
                  ? "w-full max-w-62.5 scale-100"
                  : "scale-85"
              }`}
            >
              <img
                src={image}
                alt={`Slide ${index + 1}`}
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Slide;
