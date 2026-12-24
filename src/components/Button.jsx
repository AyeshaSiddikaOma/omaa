import React from 'react'

const Button = ({ text }) => {
  return (
    <button className="w-fit mx-auto px-11 py-4 bg-black text-white rounded-[10px] font-poppins text-[15px]
transition-all duration-300 ease-in-out
hover:bg-[#222222] hover:shadow-lg hover:shadow-black/30
hover:scale-105 active:scale-95">
      {text}
    </button>
  )
}

export default Button