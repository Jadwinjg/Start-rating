import React, { useState } from 'react'
import {FaStar} from "react-icons/fa"

function StarRating({noOfStars}) {

  const [click, setClick] = useState(0)
  const [hover, setHover] = useState(0)

  function handleClick(currentIndex){
    console.log(currentIndex);
    setClick(currentIndex)
    
  }

  function handleMouseEnter(currentIndex){
   console.log(currentIndex);
   setHover(currentIndex)
  }

  function handleMouseLeave(currentIndex){
    setHover(0)
   console.log(currentIndex);
   
  }

  return (
    <div className='flex items-center justify-center m-12'>
       {
        [...Array(noOfStars)].map((_,index)=>{
         index = index+1;
return(
         <FaStar
         key={index}
         onClick={()=>handleClick(index)}
         onMouseEnter={()=>handleMouseEnter(index)}
         onMouseLeave={()=>handleMouseLeave(index)}
         className={index <= (hover || click) ? "text-yellow-400 w-10 h-10" : "text-gray-400 w-10 h-10"}
         />)
        })
       }
    </div>
  )
}

export default StarRating