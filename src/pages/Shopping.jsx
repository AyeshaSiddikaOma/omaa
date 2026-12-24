import React from "react";
import { useState, useEffect } from "react";
import ShoppingTop from "../components/ShoppingTop";
import { RxCaretDown } from "react-icons/rx";
import Container from "./../components/Container";
import ItemTwo from "./../components/ItemTwo";
import Headline from "../components/Headline";
import Sidebar from "../components/Sidebar";
import NavbarTwo from "../components/NavbarTwo";
import Blinder from "./../components/Blinder";
import { FaInstagram } from "react-icons/fa";
import Insta from "./../components/Insta";
import Subscribe from "./../components/Subscribe";
import products from "../data/products";
const Shopping = () => {
  const [columns, setColumns] = useState(3);
  const [price, setPrice] = useState("all");
const oma = products.filter((item) => {
  const productPrice = Number(item.price);

  if (price === "all") return true;

  if (price === "0-50") {
    return productPrice >= 0 && productPrice <= 50;
  }

  if (price === "50-150") {
    return productPrice > 50 && productPrice <= 150;
  }

  if (price === "150-200") {
    return productPrice > 150 && productPrice <= 200;
  }

  if (price === "200-250") {
    return productPrice > 200 && productPrice <= 250;
  }

  return false;
});
  return (
    <>
      <NavbarTwo />
      <div className="mt-30">
        <Container>
          <ShoppingTop />
          <div className="flex">
            <Sidebar setPrice={setPrice}  price={price} />
            <div className="w-244.5">
              <div className="flex justify-between items-center">
                <div className="flex justify-center items-center">
                  <h2>Best Selling</h2>
                  <RxCaretDown />
                </div>
                <select
                  value={columns}
                  onChange={(e) => setColumns(Number(e.target.value))}
                  name="show"
                  id="show"
                >
                  <option value="2">2</option>
                  <option value="3">3</option>
                </select>
              </div>
              <div
                className={`grid gap-8 ${
                  columns === 2
                    ? "grid-cols-2"
                    : columns === 3
                      ? "grid-cols-3"
                      : "grid-cols-4"
                }`}
              >
                {oma.map((item) => {
                  const firstColor = item.colors?.[0];

                  return (
                    <ItemTwo
                      key={item.id}
                      images={firstColor?.mainImage}
                      title={item.title}
                      price={item.price}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </Container>
      </div>
      <Blinder />
      <Insta />
      <Subscribe />
    </>
  );
};

export default Shopping;
