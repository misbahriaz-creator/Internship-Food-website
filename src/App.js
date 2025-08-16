import React from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landingpage from './Components/Landing page/Landingpage';
import Foodpage from './Components/Foodpage/Foodpage';
import Customerpg from './Components/Customer page/Customerpg';
import Aboutus from './Components/Aboutus/Aboutus';
import Contactus from './Components/Contactus/Contactus';
export default function App() {
  return (
    <div>
      <Router>
        <Routes>
          <Route path='/' element={<Landingpage/>} />
          <Route path='/foodpage' element={<Foodpage/>} />
          <Route path='/customerpage' element={<Customerpg/>} />
          <Route path='/aboutus' element={<Aboutus/>} />
          <Route path='/contactus' element={<Contactus/>} />

        </Routes>
      </Router>
      
    </div>
  )
}
