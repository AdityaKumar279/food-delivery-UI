import React, { useContext, useState } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'
import { StoreContext } from './StortContects';

function Navbar({ setIsLoggedIn }) {
   const {  cartItems } = useContext(StoreContext);
    const cartItemsCount = Object.keys(cartItems).reduce((count, id) => {
    return count + (cartItems[id] > 0 ? 1 : 0)
  }, 0)
  const [open, setOpen] = useState(false)
  const [showSearch, setShowSearch] = useState(false)

  return (
    <header className=" text-black shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* logo */}
          <div className="flex items-center shrink-0">
            <Link to="/" aria-label="Tomato Home">
              <img src={assets.logo} alt="Tomato logo" className="h-8 w-auto" />
            </Link>
          </div>

          {/* desktop nav */}
          <nav className="hidden md:flex md:space-x-8" aria-label="Primary">
            <Link to="/" className="px-2 py-1 rounded text-sm font-medium hover:text-orange-400">Home</Link>
            <Link to="/menu" className="px-2 py-1 rounded text-sm font-medium hover:text-orange-400">Menu</Link>
            <Link to="/your-order" className="px-2 py-1 rounded text-sm font-medium hover:text-orange-400">YourOrder</Link>
            <Link to="/contact-us" className="px-2 py-1 rounded text-sm font-medium hover:text-orange-400">Contact-Us</Link>
          </nav>

          {/* actions */}
          <div className="flex items-center gap-4 ">
            {/* search (toggles inline input on small screens) */}
            <div className="relative ">
              <button
                onClick={() => setShowSearch(s => !s)}
                aria-label="Toggle search"
                className="p-1 rounded  focus:outline-none focus:ring-2 focus:ring-orange-400"
              >
                <img src={assets.search_icon} alt="search" className="h-5 w-5 cursor-pointer " />
              </button>

              {showSearch && (
                <div className="absolute right-0 mt-2 w-64  p-2 rounded shadow-lg md:block">
                  <label htmlFor="nav-search" className="sr-only">Search menu</label>
                  <input id="nav-search" type="search" placeholder="Search menu..." className="w-full border  rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-400" />
                </div>
              )}
            </div>

            {/* cart */}
            <Link to="/cart" aria-label="Cart" className="relative p-1 rounded hover:bg-orange-100 focus:outline-none focus:ring-2 focus:ring-orange-400">
              <img src={assets.bag_icon} alt="Cart" className="h-6 w-6" />
              {/* static badge placeholder */}
              <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold leading-none text-white bg-red-600 rounded-full">{cartItemsCount}</span>
            </Link>

            {/* sign in */}
            <button
              onClick={() => setIsLoggedIn(true)}
              className="hidden sm:inline-flex items-center px-3 py-1.5 bg-orange-500 hover:bg-orange-600 text-white text-sm rounded focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              Sign in
            </button>

            {/* mobile menu toggle */}
            <button
              onClick={() => setOpen(o => !o)}
              aria-controls="mobile-menu"
              aria-expanded={open}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-orange-400"
            >
              {open ? (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ) : (
                <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" aria-hidden>
                  <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* mobile menu */}
      {open && (
        <div id="mobile-menu" className="md:hidden border-t border-gray-700">
          <div className="px-4 pt-4 pb-6 space-y-3">
            <Link to="/" onClick={() => setOpen(false)} className="block px-3 py-2 rounded text-base font-medium hover:text-orange-400">Home</Link>
            <Link to="/menu" onClick={() => setOpen(false)} className="block px-3 py-2 rounded text-base font-medium hover:text-orange-400">Menu</Link>
            <Link to="/mobile-app" onClick={() => setOpen(false)} className="block px-3 py-2 rounded text-base font-medium hover:text-orange-400">Mobile App</Link>
            <Link to="/contact-us" onClick={() => setOpen(false)} className="block px-3 py-2 rounded text-base font-medium hover:text-orange-400">Contact</Link>

            <div className="mt-2 flex items-center gap-3">
              <Link to="/cart" onClick={() => setOpen(false)} className="flex items-center gap-2 px-3 py-2 rounded hover:bg-gray-700">
                <img src={assets.bag_icon} alt="Cart" className="h-5 w-5" />
                <span>Cart</span>
              </Link>
              <button onClick={() => { setIsLoggedIn(true); setOpen(false) }} className="px-3 py-2 bg-orange-500 rounded text-white">Sign in</button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar











// import React from 'react'
// import { assets } from '../assets/frontend_assets/assets'
// import { Link } from 'react-router-dom'


// function Navbar({ setIsLoggedIn }) {
//   return (
//     <>
//     <nav className='bg-gray-800 flex justify-around items-center h-16 text-white'>
//       <div className='p-4 m-4 cursor-pointer'><Link to="/"><img src={assets.logo} alt="" /></Link></div>
//       <div>
//       <ul className='flex gap-6 justify-center items-center'>
//       <li className='text-white font-bold cursor-pointer'><Link to="/">Home</Link></li>
//       <li className='text-white font-bold cursor-pointer'><Link to="/menu">Menu</Link></li>
//       <li className='text-white font-bold cursor-pointer'><Link to="/mobile-app">Mobile App</Link></li>
//       <li className='text-white font-bold cursor-pointer'><Link to="/contact-us">Contact Us</Link></li>
//       </ul>
//       </div>
//       <div className='flex items-center gap-6'>
//       <img className='cursor-pointer' src={assets.search_icon} alt="" />
//     <Link to="/cart"><img className='cursor-pointer' src={assets.bag_icon} alt="" /></Link>

//       <button onClick={() => setIsLoggedIn(true)} className=' cursor-pointer bg-blue-500 text-white p-2 rounded'>Sign in</button>
//       </div>
//     </nav>
    
//     </>
//   )
// }

// export default Navbar