import React from 'react'
import './Aboutmeet.css'
import meet1 from '../Images/meet1.jpg'
import meet2 from '../Images/meet2.jpg'
import meet3 from '../Images/meet3.jpg'
export default function Aboutmeet() {
  return (
    <div>


        <div className="aboutmeetbg">
            <h1>
                Meet our team
            </h1>
            <div className="flexmeet">
                <div className="meetcard">
                    <img src={meet1} alt="" />
                    <h3>Mr.jhon</h3>
                </div>
                <div className="meetcard">
                    <img src={meet2} alt="" />
                    <h3>Mr.jhon</h3>
                </div>
                <div className="meetcard">
                    <img src={meet3} alt="" />
                    <h3>Mr.jhon</h3>
                </div>
            </div>

        </div>
    </div>
  )
}
