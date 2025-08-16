import React from 'react'
import './Now.css'

import nowimg from '../Images/nowimg.jpg'
export default function Now() {
  return (
    <div>

        <div className="bgcolornow">
            <div className="bgimgnow">
                <div className="bgcolorblacknow">
                    <div className="blackbg2">

                        {/* flex */}
                        <div className="flexnow">
                            <div className="leftnow">
                                <h1>Book your table <br /> now</h1>
                                <label htmlFor="">Your name</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">Your phone number</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">1 Person</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">Date</label><br />
                                <input type="text" /><br />
                                <button>Book Now</button>

                            </div>
                            <div className="linenow"></div>
                            <div className="rightnow"><h1>Order online<br /> now</h1>
                            <label htmlFor="">Your name</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">Your phone number</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">Your Location</label><br />
                                <input type="text" /><br /><br />
                                <label htmlFor="">Date</label><br />
                                <input type="text" /><br />
                                <button>Order Now</button>
                                </div>
                    </div>

                    </div>
                </div>
            </div>
        </div>


    </div>
  )
}
