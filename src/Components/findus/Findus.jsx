import React from 'react'
import './Findus.css'
import { FaLocationDot } from "react-icons/fa6";
import { IoMdTime } from "react-icons/io";
import { IoCall } from "react-icons/io5";
import { CiAt } from "react-icons/ci";

export default function Findus() {
    
  return (
    <div>
<div className="bgfind">

    <h1>Find us</h1>

    <div className="flexfind">
        <div>
            <div style={{ width: '200%', height: '450px' }}  className="map">
      <iframe
        title="Google Map"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3311.1970973565083!2d73.0551!3d33.6844!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df959c91bb4a3b%3A0xabc123456789!2sYour%20Location!5e0!3m2!1sen!2s!4v0000000000000"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
      ></iframe>
    </div>
            
        </div>
        <div className="contentflexfind">
            <h3>Get in touch with flovar</h3>
            {/* one line */}
            <div className="cardicon">
                <div className="card1">
                    <div className="iconfind"><FaLocationDot className='find' /></div>
                    
                    <h5>Position</h5>
                    <h6>Near Uk mancester</h6>
                </div>
                <div className="card1">
                    <div className="iconfind"><IoMdTime className='find' /></div>
                    

                    <h5>Time</h5>
                    <h6>9:00 to 4:00</h6>
                </div>
            </div>
            {/* one line */}
            <div className="cardicon">
                <div className="card1">
                    <div className="iconfind"><IoCall className='find'/></div>
                    

                    <h5>Contact us</h5>
                    <h6>+92847289583</h6>
                </div>
                <div className="card1">
                    <div className="iconfind"><CiAt className='find'/></div>
                    

                    <h5>Write us</h5>
                    <h6>info:resturant.com</h6>
                </div>
            </div>
        </div>
    </div>
</div>

    </div>
  )
}
