import * as ReactSlick from "react-slick";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import cardOne from "../assets/card.png";
import cardTwo from "../assets/card (1).png";
import cardThree from "../assets/card (2).png";
import Container from "./Container";
import Headline from "./Headline";

const testimonialCards = [cardOne, cardTwo, cardThree];

const Slider =
  ReactSlick.default?.default || ReactSlick.default || ReactSlick;

const ArrowButton = ({ onClick, direction }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={direction === "prev" ? "Previous testimonials" : "Next testimonials"}
    className={`absolute top-full z-20 mt-6 flex h-9 w-9 items-center justify-center rounded-full bg-white text-xl text-grey shadow-md transition hover:bg-black hover:text-white sm:h-10 sm:w-10 ${
      direction === "prev" ? "left-[calc(50%-44px)]" : "left-[calc(50%+4px)]"
    }`}
  >
    {direction === "prev" ? "‹" : "›"}
  </button>
);

const Testymony = () => {
  const settings = {
    className: "center",
    centerMode: true,
    infinite: true,
    centerPadding: "21%",
    slidesToShow: 1,
    speed: 500,
    arrows: true,
    prevArrow: <ArrowButton direction="prev" />,
    nextArrow: <ArrowButton direction="next" />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { centerPadding: "15%" },
      },
      {
        breakpoint: 640,
        settings: { centerPadding: "24px" },
      },
    ],
  };

  return (
    <section className="bg-[#FAFAFA] py-10 lg:py-14">
      <Container>
        <div className="mx-auto mb-8 max-w-3xl pt-10 text-center sm:mb-10 lg:pt-14">
          <Headline
            headText="What Our Customers Say"
            peraText="Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do."
            width="min(100%, 616px)"
            headingWidth="min(100%, 616px)"
            centered
          />
        </div>
        <div className="testimonial-slider relative pb-16">
          <Slider {...settings}>
            {testimonialCards.map((card, index) => (
              <div key={card} className="px-2 py-4">
                <img
                  src={card}
                  alt={`Customer testimonial ${index + 1}`}
                  className="block h-auto w-full object-contain"
                />
              </div>
            ))}
          </Slider>
        </div>
      </Container>
    </section>
  )
}

export default Testymony