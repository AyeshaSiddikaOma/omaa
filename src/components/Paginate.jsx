import React, { useEffect, useState } from "react";
import ReactPaginateModule from "react-paginate";
import ItemTwo from './ItemTwo';
import { useSelector } from 'react-redux';

const ReactPaginate = ReactPaginateModule.default ?? ReactPaginateModule;

const Paginate = ({ itemsPerPage, selectedCategory = "All" }) => {
  const allProducts = useSelector((state) => state.allProducts.products);
  const items = selectedCategory === "All"
    ? (allProducts ?? [])
    : (allProducts ?? []).filter((item) => item.category === selectedCategory);

  const [itemOffset, setItemOffset] = useState(0);

  useEffect(() => {
    setItemOffset(0);
  }, [selectedCategory, itemsPerPage]);

  function Items({ currentItems }) {
    return (
      <>
      <div className="flex flex-wrap justify-center">

        {currentItems &&
          currentItems.map((item) => {
               return <ItemTwo
                  key={item.id}
                  images={item.thumbnail}
                  price={item.price}
                  title={item.title}
                />}
          )}
      </div>
      </>
    );
  }
  

  //==========================================

  const endOffset = itemOffset + itemsPerPage;
  console.log(`Loading items from ${itemOffset} to ${endOffset}`);
  const currentItems = items.slice(itemOffset, endOffset);
  const pageCount = Math.ceil(items.length / itemsPerPage);
  const handlePageClick = (event) => {
    if (items.length === 0) return;

    const newOffset = (event.selected * itemsPerPage) % items.length;
    setItemOffset(newOffset);
  };
  return (
    <>
      <Items currentItems={currentItems} />
<ReactPaginate
  breakLabel="..."
  nextLabel="Next →"
  previousLabel="← Previous"
  onPageChange={handlePageClick}
  pageRangeDisplayed={4}
  marginPagesDisplayed={0}
  pageCount={pageCount}
  renderOnZeroPageCount={null}
  containerClassName="flex items-center justify-center gap-2 mt-12 mb-10"
  pageClassName="px-4 py-2 text-gray-600 cursor-pointer hover:bg-gray-100"
  activeClassName="bg-black text-white"
  previousClassName="px-4 py-2 text-gray-600 cursor-pointer hover:text-black"
  nextClassName="px-4 py-2 text-gray-600 cursor-pointer hover:text-black"
  breakClassName="px-2 text-gray-500"
  disabledClassName="opacity-40 cursor-not-allowed"
/>
    </>
  );
};

export default Paginate;
