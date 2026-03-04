import React from 'react'
import logo from '../assets/traveler-logo.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faReact } from '@fortawesome/free-brands-svg-icons';
import {faStar } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
const Navbar = () => {
  return (
    <div style={{position:'absolute',}}>
        <ul className="flex items-center justify-center gap-10 text-black font-bold text-lg h-full">
          <img src={logo} alt="logo not found" className='w-15 mr-100' />
          <Link to="/"> <li>About</li></Link>
          <Link to="/Destinations"> <li>Destinations</li></Link>
          <Link to="/Gallery"> <li>Gallery</li></Link>
          <FontAwesomeIcon icon={faReact} size="1x" className='ml-100' />
          <FontAwesomeIcon icon={faStar} size="1x" className='text-amber-700' />
        </ul>
    </div>
  )
}

export default Navbar