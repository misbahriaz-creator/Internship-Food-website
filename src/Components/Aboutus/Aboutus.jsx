import React from 'react'
import Navbar from '../Navbar/Navbar'
import Customer from '../Customer/Customer'
import Footer from '../Footer/Footer'
import Abouthero from '../Abouthero/Abouthero'
import To from '../To/To'
import About2 from '../About2/About2'
import Aboutmeet from '../Aboutmeet/Aboutmeet'

export default function Aboutus() {
  return (
    <div>
        <Navbar/>
        <Abouthero/>
        <About2/>
        <Aboutmeet/>
        <Customer/>
        <To/>
        <Footer/>
    </div>
  )
}
