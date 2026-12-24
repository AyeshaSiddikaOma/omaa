const ButtonTwo = ({ text, onClick, className }) => {
  return (
    <button
      onClick={onClick}
      className={`w-fit mx-auto px-11 py-4 text-grey rounded-[10px] font-poppins text-[15px]
      
      bg-greyTwo/10 active:shadow-lg hover:shadow-black/30
        ${className || ""}`}
    >
      {text}
    </button>
  );
};

export default ButtonTwo;