import logo from "../assets/FASCO.png";
import Container from "./Container";

const footerLinks = [
  "Support Center",
  "Invoicing",
  "Contract",
  "Careers",
  "Blog",
  "FAQs",
];

const Footer = () => {
  return (
    <footer className="border-t border-black/10 bg-white">
      <Container>
        <div className="flex flex-col items-center justify-between gap-5 py-5 sm:flex-row sm:gap-6 sm:py-6">
          <a href="#" aria-label="Fasco home" className="shrink-0">
            <img src={logo} alt="FASCO" className="h-6 w-auto" />
          </a>

          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-6 lg:gap-x-8">
              {footerLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="relative font-poppins text-xs text-grey transition-colors hover:text-black after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-linear-to-r after:from-[#8750F7] after:to-[#E879F9] after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <p className="border-t border-black/5 py-3 text-center font-poppins text-[10px] text-greyTwo">
          Copyright © 2022 Fasco. All Rights Reserved.
        </p>
      </Container>
    </footer>
  );
};

export default Footer;