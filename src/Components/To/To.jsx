import React from 'react'
import './To.css'
export default function To() {
  return (
    <div>
        <div className="bgto">

            <div className="contacttoflex">
                <div className="leftto">
                    <label htmlFor="">Enter your name</label><br />
                    <input type="text" name="" id="" placeholder='Name'/><br />
                    <label htmlFor="">Your phone number</label><br />
                    <input type="text" name="" id="" placeholder='Number'/><br />
                    <label htmlFor="">Enter Message</label><br />
                    <textarea placeholder="Text"></textarea>

                </div>
                <div className="rightto">
                    <h1>CONTACT TO <br />
           US</h1><h3>Contact us in coventrent way:</h3>
           <h4>Phone Number</h4>
           <h5>+947284284234</h5>
           <h4>Schedule</h4>
           <h5>9:00 to 4:00</h5>
           <button>Request a call </button>

                </div>
            </div>

        </div>

    </div>
  )
}
