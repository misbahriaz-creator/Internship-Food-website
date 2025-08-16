import './Peoplefood.css'
import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';


// import required modules
import { Pagination } from 'swiper/modules';
import { IoStarSharp } from "react-icons/io5";


export default function Peoplefood() {
  return (
    <div>
        <div className="bgblackpeople">
            <h1>What people says about us</h1>
            <p>Our guests love the flavor, the freshness, and the feeling. From the first bite to the last, every <br /> dish leaves a lasting impression. See why everyone’s talking about us!</p>
             <Swiper pagination={true} modules={[Pagination]} className="mySwiper">
        <SwiperSlide> 
            <div className="flexcontenth1i">
                <div className="h1"><h1>Jhon</h1></div>
                <div className="iconpeople">
                     <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' />
                </div>
            </div>
            <p>The flavors were unforgettable and the service <br /> felt like home. This place is a must-visit for <br /> food lovers.</p>
            <button>Review</button>
            
              </SwiperSlide>
        <SwiperSlide>  <div className="flexcontenth1i">
                <div className="h1"><h1>Jhon</h1></div>
                <div className="iconpeople">
                     <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' />
                </div>
            </div>
            <p>The flavors were unforgettable and the service <br /> felt like home. This place is a must-visit for <br /> food lovers.</p>
            <button>Review</button></SwiperSlide>
        <SwiperSlide> <div className="flexcontenth1i">
                <div className="h1"><h1>Jhon</h1></div>
                <div className="iconpeople">
                     <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' /> <IoStarSharp className='star4' />
                </div>
            </div>
            <p>The flavors were unforgettable and the service <br /> felt like home. This place is a must-visit for <br /> food lovers.</p>
            <button>Review</button> </SwiperSlide>
        
      </Swiper>
    
        </div>

    </div>
  )
}
