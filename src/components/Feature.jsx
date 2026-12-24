import Container from "./Container";
import highQuality from "../assets/feature.png";
import warranty from "../assets/feature (1).png";
import shipping from "../assets/feature (2).png";
import support from "../assets/feature (3).png";

const features = [
  { image: highQuality, label: "High quality" },
  { image: warranty, label: "Warranty protection" },
  { image: shipping, label: "Free shipping" },
  { image: support, label: "24/7 support" },
];

const Feature = () => (
  <section className="bg-white py-8 shadow-[0_10px_18px_-18px_rgba(0,0,0,0.35)] sm:py-10">
    <Container>
      <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-7 sm:gap-x-10 lg:justify-between">
        {features.map(({ image, label }) => (
          <div
            key={label}
            className="flex w-[calc(50%-12px)] justify-center sm:w-[calc(50%-20px)] lg:w-auto lg:flex-1"
          >
            <img
              src={image}
              alt={label}
              className="h-auto w-full max-w-55 object-contain"
            />
          </div>
        ))}
      </div>
    </Container>
  </section>
);

export default Feature;
