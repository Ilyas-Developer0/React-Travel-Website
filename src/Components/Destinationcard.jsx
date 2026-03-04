import React from 'react'
import Picture from '../assets/Destination.avif'


const Destinationcard = (props ) => {
  return (
    <div className={`flex ${props.reverse ? 'flex-row-reverse' : 'flex-row'} items-center justify-center gap-6  bg-[#0F766E] p-6 rounded-lg shadow-lg  w-full mt-16  `} > 
           <img  alt="Destination" src={props.image} className="w-1/4 h-64 object-cover rounded-2xl" />
           <div className='flex flex-col'>
            <p className='text-white w-1/1 text-justify'>{props.text}</p>
           <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow-md hover:bg-green-700 transition w-fit">
        {props.buttonText}
         </button>
           </div>
           
        </div>
  )
}

export default Destinationcard