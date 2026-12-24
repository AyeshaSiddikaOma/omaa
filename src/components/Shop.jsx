import React, { useState } from "react";
import Headline from "./Headline";
import Container from "./Container";
import ButtonTwo from "./ButtonTwo";
import Item from "./Item";
import products from "../data/product.js";
const Shop = () => {
  const [category, setCategory] = useState("all");

  const [visibleProducts, setVisibleProducts] = useState(6);
  const filteredProducts =
    category === "all"
      ? products
      : products.filter((item) => item.category === category);

      
  const displayedProducts = filteredProducts.slice(0, visibleProducts);

  return (
    <>
      <section id="new-arrivals" className="mt-8 scroll-mt-24 sm:mt-10">
        <Container>
          <div>
            <Headline
              headText={"New Arrivals"}
              width="min(100%, 616px)"
              centered
              peraText={
                "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Scelerisque duis ultrices sollicitudin aliquam sem. Scelerisque duis ultrices sollicitudin "
              }
            />
          </div>
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:mt-10 sm:gap-4 lg:justify-between">
            <ButtonTwo
              text="Men’s Fashion"
              onClick={() => setCategory("men-fashion")}
              className={`mx-0! px-4! py-3! text-xs sm:px-6! sm:text-sm lg:px-8! ${category === "men-fashion" ? "bg-black! text-white!" : ""}`}
            />

            <ButtonTwo
              text="Women’s Fashion"
              onClick={() => setCategory("women-fashion")}
              className={`mx-0! px-4! py-3! text-xs sm:px-6! sm:text-sm lg:px-8! ${category === "women-fashion" ? "bg-black! text-white!" : ""}`}
            />

            <ButtonTwo
              text="Women Accessories"
              onClick={() => setCategory("women-accessories")}
              className={`mx-0! px-4! py-3! text-xs sm:px-6! sm:text-sm lg:px-8! ${category === "women-accessories" ? "bg-black! text-white!" : ""}`}
            />

            <ButtonTwo
              text="Men Accessories"
              onClick={() => setCategory("men-accessories")}
              className={`mx-0! px-4! py-3! text-xs sm:px-6! sm:text-sm lg:px-8! ${category === "men-accessories" ? "bg-black! text-white!" : ""}`}
            />

            <ButtonTwo
              text="Discount Deals"
              onClick={() => setCategory("discount-deals")}
              className={`mx-0! px-4! py-3! text-xs sm:px-6! sm:text-sm lg:px-8! ${category === "discount-deals" ? "bg-black! text-white!" : ""}`}
            />
          </div>
          <div className="mt-8 grid grid-cols-1 justify-items-center gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-10 lg:grid-cols-3">
            {displayedProducts.map((item) => {
              return (
                <Item
                  key={item.id}
                  id={item.id}
                  name={item.name}
                  category={item.category}
                  price={item.price}
                  image={item.image}
                  rating={item.rating}
                  stockStatus={"Allmost Out Of Stock"}
                  reviewsCount={"(4.5)"}
                  brand={"fasco"}
                />
              );
            })}
          </div>
          <div className="mt-8 text-center sm:mt-10">
            {visibleProducts < filteredProducts.length && (
              <ButtonTwo
                text="View More"
                onClick={() => setVisibleProducts((prev) => prev + 6)}
                className="bg-black! text-white!"
              />
            )}
          </div>
        </Container>
      </section>
    </>
  );
};

export default Shop;
