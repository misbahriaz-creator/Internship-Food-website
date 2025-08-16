import React from 'react'
import Navbar from '../Navbar/Navbar'
import Customer from '../Customer/Customer'
import Footer from '../Footer/Footer'
import Experience from '../Experience/Experience'
import Customerhero from '../Customerhero/Customerhero'

export default function Customerpg() {
  return (
    <div>
        <Navbar/>
        <Customerhero/>
        <Customer/>
        <Experience/>
        <Footer/>
    </div>
  )
}
