import React from "react";
import Headline from "./Headline";
import BreadCrumb from "./BreadCrumb";
const ShoppingTop = () => {
  return (
    <>
        <div className="w-30 mx-auto">
          <Headline headText="Fasion" />
          <BreadCrumb />
        </div>

    </>
  );
};

export default ShoppingTop;
