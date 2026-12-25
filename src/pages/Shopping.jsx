import React, { useEffect, useState } from "react";
import ShoppingTop from "../components/ShoppingTop";
import Container from "./../components/Container";
import NavbarTwo from "../components/NavbarTwo";
import Paginate from "../components/Paginate";
import { useDispatch, useSelector } from 'react-redux';
import { setProducts } from "../slices/productSlice";
const Shopping = () => {
  const [show,setShow] = useState(9)
  const [categories,setCategories] = useState([])
  const [selectedCategory,setSelectedCategory] = useState("All")

const dispatch = useDispatch();
const allProducts = useSelector((state) => state.allProducts.products);

useEffect(() => {
  fetch('https://dummyjson.com/products?limit=100')
    .then(res => res.json())
    .then(data => {
      dispatch(setProducts(data.products));
    });
}, [dispatch]);



useEffect(()=>{
  const uniqueCategory = [...new Set(allProducts.map((item)=>item.category))]
  setCategories(uniqueCategory)
},[allProducts])
  return (
    <>
      <NavbarTwo />

      <Container className="mt-30">
        <ShoppingTop />
        <div className="flex justify-between">
          <div className="w-[20%]">
             <div className="w-82.5">
        <h2 className="text-[30px] font-Volkhov text-black">Filters</h2>

        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Sizes</h2>
          <div className="flex flex-wrap  gap-x-3 w-[150px]">
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              S
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              M
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              L
            </h2>
            <h2 className="w-10.5 h-10.5 flex justify-center mt-2 items-center border-2 text-greyTwo border-greyTwo rounded-xl text-[16px] ">
              xl
            </h2>
          </div>
        </div>
        {/* colors */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Colors</h2>
          <div className="flex mt-2 flex-col">
            <div className="flex gap-x-1">
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF6C6C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF7629] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FFF06C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#9BFF6C] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CFF9E] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CFFDC] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CB9FF] "></div>
            </div>
            <div className="flex gap-x-1 mt-2">
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CF6FF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6CA7FF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#6C7BFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#8A6CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#B66CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FC6CFF] "></div>
              <div className="w-7.5 h-7.5 rounded-full bg-[#FF6C6C] "></div>
            </div>
          </div>
        </div>
        {/* Prices */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Prices</h2>
          <div className="mt-4">
  
          </div>
        </div>

        {/* Brands */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Brands</h2>
          <div className="flex gap-x-4 mt-5">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Minimog
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Retrolie
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Brook
            </h2>
          </div>
          <div className="flex gap-x-4">
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Learts
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Vagabond
            </h2>
            <h2 className="text-[16px] font-poppins font-regular text-greyTwo">
              Abby
            </h2>
          </div>
        </div>

        {/* collections */}
        <div className="mt-10">
          <h2 className="text-[18px] font-Volkhov text-black">Tags</h2>
          <button
            type="button"
            onClick={() => setSelectedCategory("All")}
            className={`block list-none cursor-pointer font-normal capitalize font-poppins ${selectedCategory === "All" ? "text-black font-semibold" : "text-greyTwo hover:text-grey"}`}
          >
            All
          </button>
          {
  categories.map((item, index) => {
    return <button
      type="button"
      onClick={() => setSelectedCategory(item)}
      className={`block cursor-pointer font-normal capitalize font-poppins ${selectedCategory === item ? "text-black font-semibold" : "text-greyTwo hover:text-grey"}`}
      key={index}
    >{item}</button>
  })
}
        </div>
      </div>
          </div>
          <div className="w-[80%]">
            <div className="flex justify-between">
              <h2>Recent</h2>

              <select id="size" onChange={(e)=>{setShow(Number(e.target.value))}} name="size">
                <option value="">Select an option</option>
                <option value="9">9</option>
                <option value="12">12</option>
                <option value="30">20</option>
              </select>
            </div>
        <Paginate itemsPerPage={show} selectedCategory={selectedCategory} />
             
        
          </div>
        </div>
      </Container>
    </>
  );
};

export default Shopping;
