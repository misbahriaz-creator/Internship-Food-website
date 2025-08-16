import React from 'react'
import './Navbar.css'
// import 'bootstrap/dist/css/bootstrap.min.css';
import logo from '../Images/logo.png'
import { FaBars } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Navbar() {

    function toggle() {
    
    document.querySelector('.menu').classList.toggle('newsidebar');
}
  return (
    


    <div>
        <div className="navbar">
            <div className="logo">
                <img src={logo} alt="" />
            </div>
            <div className="menubar">
                <ul className='menu'>
                    <li><Link to="/" >Home</Link></li>
                    <li><Link to="/foodpage" >Food page</Link></li>
                    <li><Link to="/customerpage" >Customer Page</Link></li>
                    <li><Link to="/aboutus" >ABout us</Link></li>
                    <li><Link to="/contactus" >Contact us</Link></li>
                </ul>


                <span onClick={toggle} id="menubar"><FaBars className="fa-solid fa-bars" style={{ color: "var(--golden-color)",  } } /></span>
            </div>
        </div>

    </div>
  )
}
