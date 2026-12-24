import Headline from "./Headline";
import Container from "./Container";
import multi from "../assets/multi.png";

const Insta = () => (
  <section className="py-10 mt-20 sm:py-14 lg:py-20">
    <Container>
      <div className="mx-auto mb-10 max-w-3xl sm:mb-14 lg:mb-16">
        <Headline
          headText="Follow Us On Instagram"
          peraText="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliqua m sem. Scelerisque duis ultrices sollicitudin "
          width="min(100%, 614px)"
          headingWidth="100%"
          headingClassName="whitespace-nowrap text-2xl sm:text-4xl lg:text-[45px]"
          centered
        />
      </div>
      <img
        src={multi}
        alt="Fashion looks from the Fasco Instagram collection"
        className="block h-auto  w-full object-contain"
      />
    </Container>
  </section>
);

export default Insta;
