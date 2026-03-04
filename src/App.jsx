import React from 'react'
import Herosection from './Pages/Herosection.jsx'
import { FaUser } from 'react-icons/fa';
import { FaHotel } from 'react-icons/fa';
import { FaGuilded } from 'react-icons/fa';
import {Routes} from 'react-router-dom';
import {Route} from 'react-router-dom';
import Destination from './Pages/Destination.jsx';
import Gallery from './Pages/Gallery.jsx';
import Navbar from './Components/Navbar.jsx';
const App = () => {
  return (
    <div className='h-screen w-full bg-[#0058530D] '>   
            <Navbar/>   
        
      <Routes >
        <Route path="/" element={<Herosection/>}/>  
        <Route path="/destinations" element={<Destination/>}/>
        <Route path="/gallery" element={<Gallery/>}/>
      </Routes>
    </div>
  )
} 

export default App