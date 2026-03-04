
import React from 'react'
import Picture from '../assets/hero-bg.jpg'
import Services from '../Components/Services.jsx'
import { FaUser } from 'react-icons/fa';
import { FaHotel } from 'react-icons/fa';
import { FaGuilded } from 'react-icons/fa';
const Herosection = () => {
  return (
    <div className="h-screen bg-cover bg-center inset-0 bg-black/70 flex flex-col items-center pt-8 gap-6"  
      style={{ backgroundImage: `url(${Picture})` }}>
        <h2 className="text-white text-6xl font-bold mt-96 text-center">Your Imagination Is Your Only Limit</h2>
        <p className="text-white text-xl mt-4 text-center">We always try to make our customer Happy. We  provide all kind of facilities. 
       Your Satisfaction is our main priority</p>
       <button className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow-md hover:bg-green-700 transition">
           Discover more
         </button>

      
             <div>
        <h1 className='text-center text-3xl font-bold mt-10'>Our Services</h1>
    <div className='flex justify-center items-center gap-5 '>
      <Services icon={<FaGuilded size={40} className="text-black" />}
       title="Ticket Booking"
       description="We book all kind of national or international "/>  
      <Services  icon={<FaHotel size={40} className="text-black" />}
       title="User Guide"
       description="We book all kind of national or international "/> 
        <Services  icon={<FaUser size={40} className="text-black" />}
       title="Hotel Booking"
       description="We book all kind of national or international"/> 
      </div>
      </div>

     </div>
  )
}

export default Herosection