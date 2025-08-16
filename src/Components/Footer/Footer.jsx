import React from 'react'
import './Footer.css'
import { FaFacebookSquare } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsapp } from "react-icons/fa";


export default function Footer() {
  return (
    <div>
        <div className="footerbg">

            <div className="flexfooter">
                <div className="section1foot">
                    <h1>Stay in <br />touch</h1>
                    <p>Tel: +9207481898 <br />
                    Fax: +934842742374 <br />
                    Email: jhon@gmail.com  <br />
                    Address: <br /> London,manstert</p>
                    <div className="iconsfoot">
                        <FaFacebookSquare  className='ifoot'/>
                        <FaInstagram className='ifoot' />

                        <FaTwitter className='ifoot'/>
                        <FaWhatsapp className='ifoot'/>




                    </div>

                </div>
                <div className="section2foot">
                    <h1>Latsest news</h1>
                    <p>New! Creamy Chicken Handi now<br /> available.<br />
                    Eid Offer: 15% off (June 20–25)<br />Open till midnight (Fri–Sat)<br /> New branch in DHA Lahore!</p>

                </div>
                <div className="section3foot">
                    <h1>connec your <br />words</h1>
                    <p>Real taste. Real smiles.<br />Cooked with love. Shared with joy.<br />More than a meal — it’s a memory.<br />Eat happy. Stay connected.</p>

                </div>
                <div className="section4foot">
                    <h1>CONNECT WITH <br /> TASTE</h1>
                    <p>Where flavor meets followers.<br />
                        From your screen to your plate.<br />
                        Be part of our daily delicious story.<br />
                        Follow. Crave. Repeat.</p>

                </div>
            </div>

        </div>

    </div>
  )
}
