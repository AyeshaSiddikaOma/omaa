import React from 'react'
import Container from './Container'
import fasco from '../assets/FASCO.png'
import {Link }from 'react-router'
import { FaSearch } from "react-icons/fa";
import { FaRegUser } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa";
import { RiShoppingBagLine } from "react-icons/ri";


const NavbarTwo = () => {
  return (
    <>
      <div className="fixed top-0 left-0 z-50 w-full bg-white/95 backdrop-blur-md">

      <Container>
        <div className="flex   justify-between items-center py-5 ">
          <Link to="/">
            <img src={fasco} alt="Fasco" />
          </Link>
          
            <ul className="flex items-center gap-x-10 text-[16px] font-poppins font-normal text-grey">
              <Link to="/">
                <li className="relative cursor-pointer transition-colors duration-300 hover:text-black after:absolute after:-bottom-2 after:left-1/2 after:h-[2px] after:w-0 after:-translate-x-1/2 after:rounded-full after:bg-grey after:transition-all after:duration-300 hover:after:w-full">
                  Home
                </li>
              </Link>

        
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
          <div className="flex gap-x-5">
<FaSearch />
<FaRegUser />
<FaRegStar />
<RiShoppingBagLine />

          </div>
          
        </div>
        
      </Container>
   
    </div>
    </>
  )
}

export default NavbarTwo