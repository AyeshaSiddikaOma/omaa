import React from 'react'
import left from '../assets/left.png'
import right from '../assets/right.png'
import bottom from '../assets/image.png'
import top from '../assets/images.png'
import headline from '../assets/headline.png'
import Container from './Container';
import Button from './Button'
import { Link } from "react-router";
const Banner = () => {
  return (
    <section className="pb-10 mt-30 lg:pb-16">
      <Container>
        <div className="grid grid-cols-2 items-stretch gap-3 sm:gap-5 lg:grid-cols-[0.95fr_1fr_0.95fr] lg:gap-6">
          <div className="order-2 col-span-1 overflow-hidden rounded-[18px] lg:order-1 lg:rounded-2xl">
            <img src={left} alt="New fashion collection" className="h-full w-full object-cover" />
          </div>

          <div className="order-1 col-span-2 flex flex-col items-center justify-between gap-5 px-5 py-7 sm:px-8 sm:py-9 lg:order-2 lg:col-span-1 lg:gap-4 lg:px-6 lg:py-6">
            <img src={bottom} alt="Ultimate sale" className="w-full object-contain" />
            <img src={headline} alt="New arrivals sale" className="w-full max-w-[470px] object-contain" />
            <Link to="/shopping">
            <Button text="Shop Now" />
            </Link>
            <img src={top} alt="Limited time offers" className="w-full object-contain" />
          </div>

          <div className="order-3 col-span-1 overflow-hidden rounded-[18px] lg:order-3 lg:rounded-2xl">
            <img src={right} alt="Modern fashion style" className="h-full w-full object-cover" />
          </div>
        </div>
      </Container>
    </section>
  )
}

export default Banner