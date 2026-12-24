import React from 'react'

const itemTwo = ({images,title,price}) => {
  return (
    <>
    <div className="cursor-pointer  ">
                    <div className="w-75.5 h-100.5">
                      <img
                        src={images}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h2>{title}</h2>
                    <h2>
                      <span>price:$</span>
                      {price}
                    </h2>
                  </div>
    </>
  )
}

export default itemTwo