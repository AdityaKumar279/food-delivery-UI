// ...existing code...
import React from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { Link } from 'react-router-dom'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-black text-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="space-y-4">
          <img src={assets.logo} alt="Tomato logo" className="h-10 w-auto" />
          <p className="text-sm text-gray-400 leading-relaxed">
            Fresh ingredients, fast delivery. Tomato brings delicious meals from local kitchens to your door.
          </p>

          <div className="flex items-center gap-3">
            <a href="#" aria-label="Facebook" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
              <img src={assets.facebook_icon} alt="Facebook" className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Twitter" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
              <img src={assets.twitter_icon} alt="Twitter" className="h-5 w-5" />
            </a>
            <a href="#" aria-label="LinkedIn" className="p-2 rounded bg-gray-800 hover:bg-gray-700">
              <img src={assets.linkedin_icon} alt="LinkedIn" className="h-5 w-5" />
            </a>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-gray-100 mb-3">Company</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/about-us" className="hover:text-white">About Us</Link></li>
              <li><Link to="/your-order" className="hover:text-white">Delivery</Link></li>
              <li><a href="/privacy" className="hover:text-white">Privacy Policy</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-100 mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/help" className="hover:text-white">Help Center</Link></li>
              <li><Link to="/contact-us" className="hover:text-white">Contact-Us</Link></li>
              <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-gray-100 mb-3">Contact</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Phone: <a href="tel:+15551234567" className="hover:text-white">+1 (555) 123-4567</a></li>
              <li>Email: <a href="mailto:info@example.com" className="hover:text-white">info@example.com</a></li>
              <li>Address: 123 Main St, Anytown, USA</li>
              <li>Hours: Mon - Fri: 9am - 5pm</li>
            </ul>
          </div>
        </nav>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-400">
          <p>&copy; {year} Tomato. All rights reserved.</p>
          <div className="mt-2 sm:mt-0">
            <a href="/terms" className="hover:text-white mr-4">Terms</a>
            <a href="/security" className="hover:text-white">Security</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer














// import React from 'react'
// import { assets } from '../assets/frontend_assets/assets'

// function Footer() {
//   return (
//     <>
//     <div className='bg-black h-80 flex items-center gap-15 justify-between px-20 text-white sm:text-xs md:text-sum lg:text-base sx:text-xs'>
//       <div className='w-3xl gap-y-5 flex flex-col ' >
//         <div><img src={assets.logo} alt="logo" /></div>
//         <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. 
//           Nesciunt, optio molestias enim dolorem facilis distinctio numquam odit aliquam quaerat reiciendis repellat aperiam? 
//           Consequatur praesentium provident reprehenderit sunt nemo vitae ullam?</p>
//         <div className='flex gap-3'>
//         <div><img src={assets.facebook_icon} alt="" /></div>
//         <div><img src={assets.twitter_icon} alt="" /></div>
//         <div><img src={assets.linkedin_icon} alt="" /></div>
//         </div>
//       </div>

//       <div>
//         <h2 className='text-cyan-50 font-bold '>COMPANY</h2>
//         <ul className='gap-y-2 flex flex-col'>
//           <li className=''>Home</li>
//           <li className=''>About Us</li>
//           <li className=''>Delivery</li>
//           <li className=''>Privacy Policy</li>
//         </ul>
//       </div>
//       <div>
//         <h2 className='text-cyan-50 font-bold'>GET IN TOUCH</h2>
//         <ul className='gap-y-2 flex flex-col'>
//           <li className=''>+1 (555) 123-4567</li>
//           <li className=''>info@example.com</li>
//           <li className=''>123 Main St, Anytown, USA</li>
//           <li className=''>Mon - Fri: 9am - 5pm</li>
//         </ul>
//       </div>
     
//     </div>
//     </>
//   )
// }

// export default Footer