import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser } from '@fortawesome/free-brands-svg-icons/fa11ty';

const Services = (props) => {
  return (
    <div >
        <div className='  flex flex-col mt-10 justify-center items-center '>
            <div className='bg-[#0058530D] h-[300px] w-[423px] rounded-2xl mr-5 shadow-lime-400 flex flex-col items-center justify-center gap-5 pl-8'>
                <div>{props.icon}</div>
                <h2 className='font-bold text-2xl'>{props.title}</h2>
                <p>{props.description}</p></div>
        </div>
    </div>
  )
}

export default Services