import React, { useRef, useState } from 'react'

const login = () => {

  const ref = useRef();
  
  const handleOnClick = () => {
    let arrX = [500, 100, 200, 50, 300];
    let arrY = [200, 100, 200, 50, 300];

    for(let i=0; i<5; i++) {
      setTimeout(()=>{
        ref.current.style.left = arrY[i] + 'px';
        ref.current.style.top = arrX[i] + 'px'
      }, i * 1000)
    }
  }

  return (
    <div className='relative'>
      <div
       ref={ref}
       onClick={handleOnClick} 
       className='h-5 w-5 bg-red-500 border-2 border-black rounded-full p-15 absolute transition-all delay-0 duration-1000'
       style={{
        top: `0px`,
        left: `0px`
       }}
      >

      </div>
    </div>
  )
}

export default login