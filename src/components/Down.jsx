import React from 'react'
import Countdown from "react-countdown";

const Down = () => {
 return (
    <Countdown
      date={new Date("October 26, 2027")}
      renderer={({ days, hours, minutes, seconds }) => (
        <div className="flex gap-4">

          <div className='flex flex-col items-center'>
            <h1 className="font-digital  text-[32px] w-15 h-15 flex justify-center items-center shadow-lg text-grey rounded-2xl">{days}</h1>
            <p className='font-poppins text-greyTwo mt-2'>Days</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className="font-digital text-[32px] w-15 h-15 flex justify-center items-center shadow-lg text-grey rounded-2xl">{hours}</h1>
            <p className='font-poppins text-greyTwo mt-2'>Hours</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className="font-digital text-[32px] w-15 h-15 flex justify-center items-center shadow-lg text-grey rounded-2xl">{minutes}</h1>
            <p className='font-poppins text-greyTwo mt-2'>Minutes</p>
          </div>

          <div className='flex flex-col items-center'>
            <h1 className="font-digital text-[32px] w-15 h-15 flex justify-center items-center shadow-lg text-grey rounded-2xl">{seconds}</h1>
            <p className='font-poppins text-greyTwo mt-2'>Seconds</p>
          </div>

        </div>
      )}
    />
  );

}

export default Down