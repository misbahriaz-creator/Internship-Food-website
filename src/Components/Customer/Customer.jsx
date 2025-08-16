import React, { useEffect } from 'react';
import './Customer.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import imgcust from '../Images/customer.jpg'
import imgcust1 from '../Images/imgcust1.jpg'
import imgcust2 from '../Images/imgcust2.jpg'
import imgcust3 from '../Images/imgcust3.jpg'
import imgcust4 from '../Images/imgcust4.jpg'
import { IoStarSharp } from "react-icons/io5";

export default function Customer() {
    useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration in ms
          once: true,     // animation happens only once
        });
      }, []);
  return (
    <div>
        <div className="bgcustomer">

            <div className="flexcust">
                <div className="imgdiv">
                    <div data-aos="zoom-out-right"><img src={imgcust} alt="" /></div>
                    
                </div>
                <div className="contentcut">
                    <h1>Our Customer says</h1>

                    {/* lines */}
                    <div className="line1">
                        <div className="img1">
                            <img src={imgcust1} alt="" />
                        </div>
                        <div className="contentline1">
                            <h3>Jhon</h3>
                            <p>“Absolutely delicious! The food was fresh, flavorful, and perfectly <br /> cooked.”</p>
                            <div className="starsdiv">
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar'/><IoStarSharp className='istar' />
                            </div>
                        </div>
                    </div>
                    {/* lines */}
                    <div className="line1">
                        <div className="img1">
                            <img src={imgcust2} alt="" />
                        </div>
                        <div className="contentline1">
                            <h3>Jhon</h3>
                            <p>“Absolutely delicious! The food was fresh, flavorful, and perfectly <br /> cooked.”</p>
                            <div className="starsdiv">
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar'/><IoStarSharp className='istar' />
                            </div>
                        </div>
                    </div>
                    {/* lines */}
                    <div className="line1">
                        <div className="img1">
                            <img src={imgcust3} alt="" />
                        </div>
                        <div className="contentline1">
                            <h3>Jhon</h3>
                            <p>“Absolutely delicious! The food was fresh, flavorful, and perfectly <br /> cooked.”</p>
                            <div className="starsdiv">
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar'/><IoStarSharp className='istar' />
                            </div>
                        </div>
                    </div>
                    {/* lines */}
                    <div className="line1">
                        <div className="img1">
                            <img src={imgcust4} alt="" />
                        </div>
                        <div className="contentline1">
                            <h3>Jhon</h3>
                            <p>“Absolutely delicious! The food was fresh, flavorful, and perfectly <br /> cooked.”</p>
                            <div className="starsdiv">
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar' />
                                <IoStarSharp className='istar'/><IoStarSharp className='istar' />
                            </div>
                        </div>
                    </div>
{/*  */}<button>View More</button>
                </div>
                 
            </div>
           

        </div>


    </div>
  )
}
