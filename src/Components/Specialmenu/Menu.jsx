import React from 'react'
import './Menu.css'
import pic1 from '../Images/card1.jpg'
import pic2 from '../Images/card2.jpg'
import pic3 from '../Images/card3.jpg'

export default function Menu() {
  return (
    <div>

        <div className="bgmenu">

            <h1>
                Our Special Menu
            </h1>
            <p>"Taste Our Signature Creations"</p>

            {/* cards */}
            <div className="flexmenu">
                {/* card1 */}
                <div className="card1">
                    <img src={pic1} alt="" />
                    <h5>Chicken Karaye</h5>
                    <h6>Rs 200</h6>
                </div>
                {/* card1 */}
                <div className="card1">
                    <img src={pic2} alt="" />
                    <h5>Chicken tikka</h5>
                    <h6>Rs 400</h6>
                </div>
                {/* card1 */}
                <div className="card1">
                    <img src={pic3} alt="" />
                    <h5>Baryani</h5>
                    <h6>Rs 300</h6>
                </div>
            </div>
            <div className="flexmenu">
                {/* card1 */}
                <div className="card1">
                    <img src={pic1} alt="" />
                    <h5>Chicken Karaye</h5>
                    <h6>Rs 200</h6>
                </div>
                {/* card1 */}
                <div className="card1">
                    <img src={pic2} alt="" />
                    <h5>Chicken tikka</h5>
                    <h6>Rs 400</h6>
                </div>
                {/* card1 */}
                <div className="card1">
                    <img src={pic3} alt="" />
                    <h5>Baryani</h5>
                    <h6>Rs 300</h6>
                </div>
            </div>


        </div>


    </div>
  )
}
