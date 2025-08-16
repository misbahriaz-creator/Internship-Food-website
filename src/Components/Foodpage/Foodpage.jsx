import React from 'react'
import Navbar from '../Navbar/Navbar'
import Menu from '../Specialmenu/Menu'
import Footer from '../Footer/Footer'
import Famous from '../Famous/Famous'
import Peoplefood from '../Peoplefood/Peoplefood'
import To from '../To/To'

export default function Foodpage() {
  return (
    <div>
        <Navbar/>
        <Famous/>
        <Menu/>
        <Peoplefood/>
        <To/>
        <Footer/>
    </div>
  )
}
