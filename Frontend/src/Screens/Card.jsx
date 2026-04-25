import React, { useContext, useState } from 'react'
import { assets } from '../assets/frontend_assets/assets'
import { StoreContext } from '../Components/StortContects'

function Card({ id, name, image, description, price }) {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext)
  const [imageLoading, setImageLoading] = useState(true)

  const quantity = cartItems[id] || 0

  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 overflow-hidden group h-full flex flex-col hover:scale-105 transform">
      
      {/* Image Container */}
      <div className="relative w-full h-48 sm:h-56 md:h-64 overflow-hidden bg-gray-100 dark:bg-gray-800">
        {imageLoading && (
          <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-100 dark:from-gray-700 dark:to-gray-800 animate-pulse" />
        )}
        <img
          src={image}
          alt={name}
          loading="lazy"
          onLoad={() => setImageLoading(false)}
          className={`w-full h-full object-cover group-hover:scale-110 transition-transform duration-300 ${
            imageLoading ? 'opacity-0' : 'opacity-100'
          }`}
        />

        {/* Badge */}
        <div className="absolute top-3 right-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-semibold">
          ${price}
        </div>
      </div>

      {/* Content Container */}
      <div className="flex flex-col flex-grow p-3 sm:p-4 md:p-5">
        
        {/* Title */}
        <h2 className="text-base sm:text-lg md:text-xl font-bold text-gray-900  mb-1 line-clamp-2">
          {name}
        </h2>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-2">
          <img src={assets.rating_starts} alt="rating" className="h-4 sm:h-5 w-auto" />
          <span className="text-xs sm:text-sm text-gray-500 dark:text-gray-600">(4.8)</span>
        </div>

        {/* Description */}
        <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-500 mb-4 line-clamp-2 flex-grow">
          {description}
        </p>

        {/* Cart Controls */}
        <div className="flex gap-2 items-center">
          {quantity === 0 ? (
            <button
              onClick={() => addToCart(id)}
              aria-label={`Add ${name} to cart`}
              className="flex-1 bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-semibold py-2 px-3 rounded-lg transition duration-200 text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 6H6.28l-.31-1.243A1 1 0 005 4H3a1 1 0 000 2h1.52l.26 1.04h11.704l-2.332 4.663-.02.04H6.414L4.414 3H3z" />
              </svg>
              Add
            </button>
          ) : (
            <div className="flex items-center gap-2 flex-1 bg-gray-100  rounded-lg p-1">
              <button
                onClick={() => removeFromCart(id)}
                aria-label={`Remove ${name} from cart`}
                className="flex-1 bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-bold py-1.5 px-2 rounded transition duration-200 text-sm sm:text-base flex items-center justify-center"
              >
                −
              </button>

              <span className="flex-1 text-center font-semibold text-gray-900  text-sm sm:text-base">
                {quantity}
              </span>

              <button
                onClick={() => addToCart(id)}
                aria-label={`Add more ${name} to cart`}
                className="flex-1 bg-green-500 hover:bg-green-600 active:bg-green-700 text-white font-bold py-1.5 px-2 rounded transition duration-200 text-sm sm:text-base flex items-center justify-center"
              >
                +
              </button>
            </div>
          )}
        </div>

        {/* Quick View Link */}
        <button className="mt-3 text-orange-500 hover:text-orange-600 font-medium text-xs sm:text-sm transition underline">
          View Details
        </button>
      </div>
    </div>
  )
}

export default Card















// import React, { useContext } from 'react'
// import { assets, food_list } from '../assets/frontend_assets/assets';
// import { StoreContext } from '../Components/StortContects';


// function Card({id, name, image, description, price}) {

//   const {cartItems,
//     addToCart,
//     removeFromCart
//   } = useContext(StoreContext);

//   return (
//     <>
    
//     <div key={id} className=' bg-white p-5 shadow cursor-pointer hover:shadow-lg rounded hover:scale-105'>
//           <img src={image} alt="food_images" />
//           {!cartItems[id] 
//           ?<button className='bg-blue-500 text-white p-2 rounded' onClick={() => addToCart(id)}>Add to Cart</button>
//           : <div className='flex items-center'>
//               <button className='bg-red-500 text-white p-2 rounded' onClick={() => removeFromCart(id)}> - </button>
//               <span className='mx-2'>{cartItems[id]}</span>
//               <button className='bg-green-500 text-white p-2 rounded' onClick={() => addToCart(id)}> + </button>
//             </div>}

//           <h2 className='font-bold text-lg'>{name}</h2>
//           <img src={assets.rating_starts} alt="" />

//           <p className='font-medium'>{description}</p>
//           <span className='font-bold'>${price}</span>
//         </div>
        
  
//     </>
    
//   )
// }

// export default Card




  {/* <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 p-5'>
      {food_list.map((item,index) => (
        <div key={index} className=' bg-white p-5 shadow cursor-pointer hover:shadow-lg rounded hover:scale-105'>
          <img src={item.image} alt="food_images" />
          {!itemCount 
          ?<button className='bg-blue-500 text-white p-2 rounded' onClick={() => setItemCount(prev => prev + 1)}>Add to Cart</button>
          : <div className='flex items-center'>
              <button className='bg-red-500 text-white p-2 rounded' onClick={() => {if(index + 1 === item._id) setItemCount(prev => prev - 1);}}> - </button>
              <span className='mx-2'>{itemCount}</span>
              <button className='bg-green-500 text-white p-2 rounded' onClick={() => {if(index + 1 == item._id) setItemCount(prev => prev + 1);}}> + </button>
            </div>}

          <h2 className='font-bold text-lg'>{item.name}</h2>
          <img src={assets.rating_starts} alt="" />

          <p className='font-medium'>{item.description}</p>
          <span className='font-bold'>${item.price}</span>
        </div>
      ))}
    </div> */}