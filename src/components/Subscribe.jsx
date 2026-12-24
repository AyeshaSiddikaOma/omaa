import Container from "./Container";
import Headline from "./Headline";
import Button from "./Button";
import girl from "../assets/girl.png";
import boy from "../assets/boy.png";

const Subscribe = () => (
  <section className="overflow-hidden bg-white py-10 mt-15 sm:py-14 lg:py-16">
    <Container>
      <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.8fr)_minmax(0,1fr)] lg:gap-8">
        <img
          src={boy}
          alt="Model wearing a mustard coat"
          className="order-2 mx-auto h-52 w-auto max-w-full object-contain sm:h-64 lg:order-1 lg:h-87.5 xl:h-102.5"
        />

        <form
          className="order-1 mx-auto w-full max-w-177.75 text-center lg:order-2 lg:mb-12"
          onSubmit={(event) => event.preventDefault()}
        >
          <div className="rounded-xl px-5 py-7 shadow-[0_12px_35px_rgba(0,0,0,0.08)] sm:px-8 sm:py-9 lg:px-5">
            <Headline
              headText="Subscribe To Our Newsletter"
              peraText="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin."
              width="min(100%, 631px)"
              headingWidth="min(100%, 631px)"
              headingClassName="text-2xl sm:text-3xl lg:text-[34px]"
              centered
            />
            <div className="mt-6 sm:mt-8">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                placeholder="michael@ymail.com"
                className="h-12 w-full rounded-md border border-black/5 bg-white px-4 font-poppins text-sm text-grey outline-none placeholder:text-greyTwo focus:border-black/30"
                required
              />
            </div>
          </div>
          <div className="mt-5 flex justify-center sm:mt-6">
            <Button text="Subscribe Now" />
          </div>
        </form>

        <img
          src={girl}
          alt="Model wearing a grey coat"
          className="order-3 mx-auto h-52 w-auto max-w-full object-contain sm:h-64 lg:h-87.5 xl:h-102.5"
        />
      </div>
    </Container>
  </section>
);

export default Subscribe;
