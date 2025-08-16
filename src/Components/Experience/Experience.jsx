import React from 'react'
import './Experience.css'
import exp1 from '../Images/exp1.jpg'
import exp2 from '../Images/exp2.jpg'
export default function Experience() {
  return (
    <div>


                    <div className="bgblackex">
                        <h1>our customer experience</h1>
        <div className="fleximages">
            <div className="img1ex">
                <img src={exp1} alt="" />
            </div>
            <div className="img2ex">
                <img src={exp2} alt="" />
            </div>

        </div>
                    </div>


    </div>
  )
}
