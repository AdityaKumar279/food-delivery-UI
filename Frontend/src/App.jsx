
import { Route, Routes } from 'react-router-dom'
import './App.css'
import Home from './Components/Home'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import { useState } from 'react'
import LoginPopup from './Components/LoginPopup/LoginPopup'
import Cart from './Components/Cart'
import PlaceOrder from './Components/PlaceOrder'
import ContactUS from './Screens/ContactUS'
import Menu from './Screens/Menu'
import AboutUs from './Screens/AboutUs'
import YourOrder from './Screens/YourOrder'
import { ToastContainer, toast } from 'react-toastify';

function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
    <ToastContainer />
    {isLoggedIn ? <LoginPopup setIsLoggedIn={setIsLoggedIn} /> : <></>}
      <Navbar setIsLoggedIn={setIsLoggedIn} />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/PlaceOrder" element={<PlaceOrder />} />
        <Route path="contact-us" element={<ContactUS />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/your-order" element={<YourOrder />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
