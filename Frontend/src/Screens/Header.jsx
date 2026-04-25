
  import React from 'react'
  import { assets } from '../assets/frontend_assets/assets'
  import { useNavigate } from 'react-router-dom'
  
  function Header() {
    const navigate = useNavigate()
  
    const handleViewMenu = () => {
      navigate('/menu')
    }
  
    return (
      <header className="mt-12 relative w-full h-64 sm:h-96 md:h-[500px] lg:h-[600px] overflow-hidden rounded-3xl mb-6 sm:mb-8 lg:mb-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-0">
        {/* Background Image with Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${assets.header_img})` }}
          role="img"
          aria-label="Delicious food delivery hero banner"
        />
  
        {/* Dark Overlay for Better Text Contrast */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/50 to-black/40" />
  
        {/* Content Container */}
        <div className="relative h-full flex flex-col justify-center items-start px-6 sm:px-8 md:px-12 lg:px-16 text-left">
          <div className="max-w-2xl space-y-3 sm:space-y-4 md:space-y-6">
            {/* Main Heading */}
            <div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white leading-tight drop-shadow-lg">
                Order Your Favorite
                <span className="block text-orange-400">Delicious Food</span>
                Delivered to You
              </h1>
            </div>
  
            {/* Subheading */}
            <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-100 drop-shadow-md max-w-xl leading-relaxed">
              Fresh ingredients, fast delivery, and guaranteed satisfaction. Browse our menu and order now!
            </p>
  
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-2 sm:pt-4 md:pt-6">
              <button
                onClick={handleViewMenu}
                className="px-6 sm:px-8 py-2.5 sm:py-3 md:py-4 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold text-sm sm:text-base rounded-lg transition duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 focus:ring-offset-black"
              >
                View Menu
              </button>
  
              <button
                onClick={() => navigate('/contact-us')}
                className="px-6 sm:px-8 py-2.5 sm:py-3 md:py-4 bg-white hover:bg-gray-100 active:bg-gray-200 text-gray-900 font-semibold text-sm sm:text-base rounded-lg transition duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 focus:ring-offset-black"
              >
                Contact Us
              </button>
            </div>
  
            {/* Quick Stats */}
            <div className="hidden sm:flex flex-wrap gap-4 md:gap-8 pt-4 md:pt-8">
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold text-orange-400">500+</span>
                <span className="text-xs md:text-sm text-gray-200">Dishes Available</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold text-orange-400">30 min</span>
                <span className="text-xs md:text-sm text-gray-200">Fast Delivery</span>
              </div>
              <div className="flex flex-col">
                <span className="text-xl md:text-2xl font-bold text-orange-400">4.8★</span>
                <span className="text-xs md:text-sm text-gray-200">Customer Rating</span>
              </div>
            </div>
          </div>
        </div>
  
        {/* Scroll Indicator - Desktop Only */}
        <div className="hidden lg:flex absolute bottom-6 left-1/2 transform -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white opacity-70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </header>
    )
  }
  
  export default Header




//   import React from 'react'
// import { assets } from '../assets/frontend_assets/assets'

// import Card from './Card'

// function Header() {
//   return (
//     <><div className=' mb-5 rounded-2xl bg-cover h-100' style={{ backgroundImage: `url(${assets.header_img})` }}>

//         <div className=' bg-opacity-50 h-full flex flex-col justify-center items-center'>
//             <h1 className='text-white text-4xl font-bold'>Delicious Food Delivered To You</h1>
//             <p className='text-white text-lg'>Order your favorite meals from our restaurant</p>
//             <button className='bg-white mt-1 cursor-pointer bg-opacity-50 text-black p-1.5 rounded hover:scale-105'>View Menu</button>
//         </div>
//     </div>

    
    
    //</>
    
 // )  