import React, { useEffect } from 'react';
import './About2.css';
import about2pic from '../Images/exp2.jpg';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function About2() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration in ms
      once: true,     // animation happens only once
    });
  }, []);
  return (
    <div>
        <div className="bg2about">
            <h1>we invite you to visit  <br />
       our restaurant</h1>
       <div className="imgabout2">
        <div data-aos="flip-up"><img src={about2pic} alt="" /></div>
        
       </div>
        </div>
<script>
  AOS.init();
</script>
    </div>
  )
}
