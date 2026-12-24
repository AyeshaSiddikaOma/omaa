import Headline from "./Headline";
import Container from "./Container";
import Button from "./Button";
import Down from "./Down";
import Slide from "./Slide";

const Deals = () => {
  return (
    <section id="deals">
      <Container>
        <div className="flex flex-col gap-y-8 lg:flex-row lg:justify-between lg:gap-y-0">

          {/* Left Content */}
          <div className="relative z-10 w-full lg:max-w-[30%]">
            <Headline
              headText="Deals Of The Month"
              width={434}
              peraText="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin"
            />

            <div className="mt-5">
              <Button text="Buy Now" />

              <div className="mt-4">
                <h2 className="py-4 font-poppins text-[28px] font-medium tracking-tighter text-grey">
                  Hurry, Before It’s Too Late!
                </h2>

                <Down />
              </div>
            </div>
          </div>

          {/* Right Slider */}
          <div className="relative z-20 w-full overflow-visible lg:max-w-[60%]">
            <Slide />
          </div>

        </div>
      </Container>
    </section>
  );
};

export default Deals;
