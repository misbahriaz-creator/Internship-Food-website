import React from 'react'
import Navbar from '../Navbar/Navbar'
import Herosection from '../Herosection/Herosection'
import Section3 from '../Section3/Section3'
import About from '../About/About'
import Menu from '../Specialmenu/Menu'
import Customer from '../Customer/Customer'
import Now from '../Now/Now'
import Footer from '../Footer/Footer'

export default function Landingpage() {
  return (
    <div>
        <Navbar/>
        <Herosection/>
        <Section3/>
        <About/>
        <Menu/>
        <Customer/>
        <Now/>
        <Footer/>
    </div>
  )
}
