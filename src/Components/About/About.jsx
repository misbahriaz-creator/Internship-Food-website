import React from 'react'
import  './About.css'
import about1 from '../Images/about1.jpg'
import about2 from '../Images/about2.jpg'

export default function About() {
  return (
    <div>
        <div className="blackbgabout">
           <div className="head">
             <h1>About us</h1>
           </div>

           <div className="flexabout">
            <div className="img1about">
                <img src={about1} alt="" />
            </div>
            <div className="contentabout">
                <h1>Traditional <br /> & Modern</h1>
                <p>At our restaurant, we believe food brings  <br />
                people together. Each dish is made with love,  <br /> 
                care, and a passion for flavor.</p>
                <div className="btnread"><button>Read More </button></div>
            </div>
            <div className="img2">
                <img src={about2} alt="" />
            </div>
           </div>
        </div>
    </div>
  )
}
