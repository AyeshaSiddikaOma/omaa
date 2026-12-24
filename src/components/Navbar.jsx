import React from "react";
import fasco from "../assets/fasco.png";
import Container from "./Container";
import Button from "./Button";
import { Link } from "react-router";

const Navbar = () => {
  return (
    <>
    <div className="fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md">

      <Container>
        <div className="flex   justify-between items-center py-5 ">
          <Link to="/">
            <img src={fasco} alt="Fasco" />
          </Link>
          <div className="flex gap-x-10 items-center">
            <ul className="flex items-center gap-x-10 text-[16px] font-poppins font-normal text-grey">
              <Link to="/">
                <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                  Home home
                </li>
              </Link>

              <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                <a href="#deals">Deals</a>
              </li>
              <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                <a href="#new-arrivals">New Arrivals</a>
              </li>
              <Link to="/Shopping">
                <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                  Shop
                </li>
              </Link>
              <Link to="/sign">
                <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                  Sign In
                </li>
              </Link>
            </ul>
            <Link to="/sign">
              <Button text="Sign Up" />
            </Link>
          </div>
        </div>
      </Container>
    </div>
    </>
  );
};

export default Navbar;
