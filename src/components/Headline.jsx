const Headline = ({headText,peraText,width,headingWidth,headingClassName = '',centered = false}) => {
  const paragraphWidth = typeof width === 'number' ? `${width}px` : width
  const alignmentClass = centered ? 'mx-auto text-center' : ''

  return (
    <>
    <div className="">

    <h2
      className={`text-3xl sm:text-4xl lg:text-[45px] font-Volkhov text-grey font-normal w-full max-w-111 lg:w-111 ${alignmentClass} ${headingClassName}`}
      style={headingWidth ? { width: headingWidth, maxWidth: headingWidth } : undefined}
    >
        {headText}
    </h2>
    <p
      className={`text-[16px] mt-3 w-full font-normal font-poppins text-greyTwo ${alignmentClass}`}
      style={paragraphWidth ? { width: paragraphWidth } : undefined}
    >
      {peraText}
    </p>
    </div>
    </>
  )
}

export default Headline