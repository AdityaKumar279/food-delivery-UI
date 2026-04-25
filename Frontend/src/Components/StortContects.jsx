import { createContext, useEffect, useState } from "react";
import { food_list } from '../assets/frontend_assets/assets';

export const StoreContext = createContext(null);

const StoreProvider = (props) => {
  const [cartItems, setCartItems] = useState({});
  const [sIsLoggedIn, setIsLoggedIn] = useState(true)
  const [token, setToken] = useState("");

  const addToCart = (itemId) => {
    if (!cartItems[itemId]) {
      setCartItems((prevItems) => ({
        ...prevItems,
        [itemId]: 1
      }));
    } else {
      setCartItems((prevItems) => ({
        ...prevItems,
        [itemId]: prevItems[itemId] + 1,
      }));
    }
  };

  const removeFromCart = (itemId) => {
    setCartItems((prevItems) => ({ ...prevItems, [itemId]: prevItems[itemId] - 1 }));
  }

  useEffect(() => {
    console.log(cartItems);
  }, [cartItems]);

  const contextValue = {
    // Define your store contents here
    food_list,
    cartItems,
    setCartItems,
    addToCart,
    removeFromCart,
    setIsLoggedIn,
    token,
    setToken,

  };

  return (
    <StoreContext.Provider value={contextValue}>
      {props.children}
    </StoreContext.Provider>
  );
};

export default StoreProvider;






// import React from "react"
// import { StoreContext } from "./StortContects"
// import { assets } from "../assets/frontend_assets/assets"
// import { useNavigate } from "react-router-dom"

// function Cart() {
//   const { food_list, cartItems, removeFromCart } = React.useContext(StoreContext)
//   const navigate = useNavigate()

//   const cartTotal = Object.keys(cartItems).reduce((total, id) => {
//     const item = food_list.find(item => item._id === id)
//     return total + (item?.price * cartItems[id] || 0)
//   }, 0)

//   const cartItemsCount = Object.keys(cartItems).reduce((count, id) => {
//     return count + (cartItems[id] > 0 ? 1 : 0)
//   }, 0)

//   const cartItemsInView = food_list.filter(item => cartItems[item._id] > 0)

//   return (
//     <div className="max-w-5xl mx-auto my-10 px-4">
//       <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Shopping Cart</h1>

//       {cartItemsInView.length === 0 ? (
//         <div className="text-center py-12">
//           <p className="text-gray-500 text-lg mb-4">Your cart is empty</p>
//           <button
//             onClick={() => navigate("/")}
//             className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2 rounded transition"
//           >
//             Continue Shopping
//           </button>
//         </div>
//       ) : (
//         <div className="space-y-6">
//           {/* Table Header - Desktop */}
//           <div className="hidden sm:grid grid-cols-6 gap-4 p-4 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-t-lg">
//             <div>Item</div>
//             <div>Name</div>
//             <div>Price</div>
//             <div>Quantity</div>
//             <div>Total</div>
//             <div>Action</div>
//           </div>

//           {/* Cart Items */}
//           <div className="space-y-3 sm:space-y-0">
//             {cartItemsInView.map((item, index) => (
//               <div key={item._id || index}>
//                 <div className="grid grid-cols-1 sm:grid-cols-6 gap-4 p-4 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded items-center">
//                   {/* Image */}
//                   <div className="flex items-center">
//                     <img
//                       className="w-16 h-16 object-cover rounded"
//                       src={item.image}
//                       alt={item.name}
//                       loading="lazy"
//                     />
//                   </div>

//                   {/* Name */}
//                   <div>
//                     <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">{item.name}</p>
//                   </div>

//                   {/* Price */}
//                   <div>
//                     <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">${item.price.toFixed(2)}</p>
//                   </div>

//                   {/* Quantity */}
//                   <div>
//                     <p className="text-sm sm:text-base text-gray-600 dark:text-gray-300">{cartItems[item._id]}</p>
//                   </div>

//                   {/* Total */}
//                   <div>
//                     <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
//                       ${(item.price * cartItems[item._id]).toFixed(2)}
//                     </p>
//                   </div>

//                   {/* Remove Button */}
//                   <div>
//                     <button
//                       onClick={() => removeFromCart(item._id)}
//                       aria-label={`Remove ${item.name} from cart`}
//                       className="bg-red-500 hover:bg-red-600 text-white font-bold w-8 h-8 rounded flex items-center justify-center transition"
//                     >
//                       ✕
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* Cart Summary */}
//           <div className="flex flex-col sm:flex-row gap-6 mt-8">
//             {/* Summary Box */}
//             <div className="sm:ml-auto w-full sm:w-80 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 space-y-4">
//               <h2 className="text-lg font-bold text-gray-900 dark:text-white">Order Summary</h2>

//               <div className="space-y-3 border-t border-gray-200 dark:border-gray-700 pt-4">
//                 <div className="flex justify-between text-gray-600 dark:text-gray-300">
//                   <span>Subtotal ({cartItemsCount} items)</span>
//                   <span>${cartTotal.toFixed(2)}</span>
//                 </div>

//                 <div className="flex justify-between text-gray-600 dark:text-gray-300">
//                   <span>Delivery Fee</span>
//                   <span className="text-green-500 font-semibold">Free</span>
//                 </div>

//                 <div className="border-t border-gray-200 dark:border-gray-700 pt-3 flex justify-between text-lg font-bold text-gray-900 dark:text-white">
//                   <span>Total</span>
//                   <span>${cartTotal.toFixed(2)}</span>
//                 </div>
//               </div>

//               <button
//                 onClick={() => navigate("/PlaceOrder")}
//                 className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded transition"
//               >
//                 Proceed to Checkout
//               </button>

//               <button
//                 onClick={() => navigate("/")}
//                 className="w-full bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white font-medium py-2 rounded transition"
//               >
//                 Continue Shopping
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }

// export default Cart
