import React, { useEffect } from 'react';
import './Section3.css'
import AOS from 'aos';
import 'aos/dist/aos.css';
import section3img from '../Images/section3img.png'
export default function Section3() {
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);
  return (
    <div>
        <div className="blackbgsection3">

            <div className="flexsection3">
                <div className="leftcontent3">
                    <h1>Welcome to <br />
                        The Golden   <br />
                        Flork</h1>
                        <p>Welcome to our restaurant — a place where every<br /> meal is crafted with heart and served with warmth.<br /> From the moment you step in, we invite you to relax,<br /> enjoy bold flavors, and create lasting memories.<br /> Whether you're here for a casual bite or a special<br /> occasion, our kitchen is ready to delight your senses.<br /> Come hungry, leave happy — that's our promise.</p>
                        <button>Learn More</button>

                </div>
                <div className="rightcontent3">
                    <div data-aos="zoom-out-up">
                    <img src={section3img} alt="" /></div>

                </div>
            </div>
        </div>

    </div>
  )
}
