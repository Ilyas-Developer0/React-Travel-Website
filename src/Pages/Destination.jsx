import React from 'react'
import Destinationcard from '../Components/Destinationcard'
import Picture from '../assets/Destination.avif'
import kalam from '../assets/kalam.jpg';
import malamjabba from '../assets/Malamjabba.jpg'
const Destination = () => {
  return (
    <div className='bg-[#FFFFFF] h-fit w-full flex flex-col justify-center items-center '>
        <Destinationcard 
        image ={kalam}
        text={<p>
        Discover our exciting travel destinations around the world!
        Discover breathtaking destinations that turn every journey into an unforgettable experience. From serene beaches and majestic mountains to vibrant cities rich in culture and history, we offer places that match every travel style. Each destination is carefully selected to provide comfort, adventure, and authentic local experiences. Whether you’re planning a relaxing getaway or an exciting exploration, our destinations promise memories that last a lifetime. Start your journey with us and explore the world in a way you’ve always imagined.</p>}
        buttonText="Explore Swat" reverse={true}/>

         <Destinationcard image={Picture} text={<>
        <p>Experience the romance and charm of Paris, the City of Light. Stroll along the Seine River, visit iconic landmarks like the Eiffel Tower and Louvre Museum, and indulge in world-class cuisine at cozy cafes. Paris offers a perfect blend of history, art, and culture for every traveler.
        Experience the romance and charm of Paris, the City of Light. Stroll along the Seine River, visit iconic landmarks like the Eiffel Tower and Louvre Museum, and indulge in world-class cuisine at cozy cafes. Paris offers a perfect blend of history, art, and culture for every traveler.</p></>}
        buttonText="Discover Kalam"/> 

          <Destinationcard image={malamjabba} text={<>
        <p>Experience the romance and charm of Paris, the City of Light. Stroll along the Seine River, visit iconic landmarks like the Eiffel Tower and Louvre Museum, and indulge in world-class cuisine at cozy cafes. Paris offers a perfect blend of history, art, and culture for every traveler.
        Experience the romance and charm of Paris, the City of Light. Stroll along the Seine River, visit iconic landmarks like the Eiffel Tower and Louvre Museum, and indulge in world-class cuisine at cozy cafes. Paris offers a perfect blend of history, art, and culture for every traveler.</p></>}
        buttonText="See Charbagh" reverse = {true}/> 
        </div>

       
  )
}

export default Destination