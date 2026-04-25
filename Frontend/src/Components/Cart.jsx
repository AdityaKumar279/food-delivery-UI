import React from "react"
import { StoreContext } from "./StortContects"
import { assets } from "../assets/frontend_assets/assets"
import { useNavigate } from "react-router-dom"

function Cart() {
  const { food_list, cartItems, removeFromCart } = React.useContext(StoreContext)
  const navigate = useNavigate()

  const cartTotal = Object.keys(cartItems).reduce((total, id) => {
    const item = food_list.find(item => item._id === id)
    return total + (item?.price * cartItems[id] || 0)
  }, 0)

  const cartItemsCount = Object.keys(cartItems).reduce((count, id) => {
    return count + (cartItems[id] > 0 ? 1 : 0)
  }, 0)

  const cartItemsInView = food_list.filter(item => cartItems[item._id] > 0)

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">Shopping Cart</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">{cartItemsCount} item(s)</p>
        </div>

        {cartItemsInView.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-8 sm:p-12 text-center">
            <div className="mb-6">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <p className="text-gray-500 dark:text-gray-400 text-lg mb-6">Your cart is empty</p>
            <button
              onClick={() => navigate("/")}
              className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-medium transition duration-200"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items Section */}
            <div className="lg:col-span-2">
              {/* Desktop Table Header */}
              <div className="hidden md:grid grid-cols-12 gap-4 p-4 font-semibold text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-800 rounded-t-lg mb-1">
                <div className="col-span-3">Product</div>
                <div className="col-span-2 text-center">Price</div>
                <div className="col-span-2 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
                <div className="col-span-2 text-center">Action</div>
              </div>

              {/* Cart Items */}
              <div className="space-y-4">
                {cartItemsInView.map((item, index) => (
                  <div
                    key={item._id || index}
                    className="bg-white  border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden hover:shadow-md transition duration-200"
                  >
                    {/* Mobile Layout */}
                    <div className="md:hidden p-4">
                      <div className="flex gap-4 mb-4">
                        <img
                          className="w-24 h-24 object-cover rounded-lg flex-shrink-0"
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                        />
                        <div className="flex-grow">
                          <h3 className="text-base font-semibold   mb-2">{item.name}</h3>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-500 dark:text-gray-500">Price: <span className="font-semibold text-gray-900 ">${item.price.toFixed(2)}</span></p>
                              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">Qty: <span className="font-semibold text-gray-900 ">{cartItems[item._id]}</span></p>
                            </div>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-gray-200 dark:border-gray-700">
                        <div>
                          <p className="text-sm text-gray-500 dark:text-gray-500">Total</p>
                          <p className="text-lg font-bold text-orange-500">${(item.price * cartItems[item._id]).toFixed(2)}</p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="bg-red-500 hover:bg-red-600 text-white p-2 rounded-lg transition duration-200"
                        >
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </div>
                    </div>

                    {/* Desktop Layout */}
                    <div className="hidden md:grid grid-cols-12 gap-4 p-4 items-center bg-gray-50 ">
                      {/* Product */}
                      <div className="col-span-3 flex items-center gap-3">
                        <img
                          className="w-16 h-16 object-cover rounded-lg"
                          src={item.image}
                          alt={item.name}
                          loading="lazy"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">{item.name}</p>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="col-span-2 text-center">
                        <p className="text-sm font-medium text-gray-900 ">${item.price.toFixed(2)}</p>
                      </div>

                      {/* Quantity */}
                      <div className="col-span-2 text-center">
                        <p className="text-sm font-medium text-gray-900 ">{cartItems[item._id]}</p>
                      </div>

                      {/* Total */}
                      <div className="col-span-3 text-right">
                        <p className="text-sm font-bold text-orange-500">${(item.price * cartItems[item._id]).toFixed(2)}</p>
                      </div>

                      {/* Action */}
                      <div className="col-span-2 text-center">
                        <button
                          onClick={() => removeFromCart(item._id)}
                          aria-label={`Remove ${item.name} from cart`}
                          className="bg-red-500 hover:bg-red-600 text-white px-3 py-2 rounded-lg text-sm font-medium transition duration-200"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white  border border-gray-200 dark:border-gray-800 rounded-lg p-6 sticky top-4">
                <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Order Summary</h2>

                <div className="space-y-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-500">Subtotal</span>
                    <span className="text-gray-900  font-medium">${cartTotal.toFixed(2)}</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-500">Delivery Fee</span>
                    <span className="text-green-600 dark:text-green-400 font-medium">Free</span>
                  </div>

                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600 dark:text-gray-500">Tax</span>
                    <span className="text-gray-900  font-medium">${(cartTotal * 0.08).toFixed(2)}</span>
                  </div>

                  <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                    <div className="flex justify-between items-center mb-6">
                      <span className="text-lg font-bold text-gray-900 dark:text-white">Total</span>
                      <span className="text-2xl font-bold text-orange-500">${(cartTotal + cartTotal * 0.08).toFixed(2)}</span>
                    </div>

                    <button
                      onClick={() => navigate("/PlaceOrder")}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-lg transition duration-200 mb-3"
                    >
                      Proceed to Checkout
                    </button>

                    <button
                      onClick={() => navigate("/")}
                      className="w-full bg-gray-200 dark:bg-gray-800 hover:bg-gray-300 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-medium py-2 rounded-lg transition duration-200"
                    >
                      Continue Shopping
                    </button>
                  </div>
                </div>

                {/* Promo Code */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-700 rounded-lg bg-gray-50 dark:bg-gray-800 text-gray-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button className="w-full mt-2 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white font-medium py-2 rounded-lg text-sm hover:bg-gray-300 dark:hover:bg-gray-700 transition duration-200">
                    Apply
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Cart










// import React from "react";
// import { StoreContext } from "./StortContects";
// import { assets } from "../assets/frontend_assets/assets";
// import { useNavigate } from "react-router-dom";

// function Cart() {
//   const { food_list, cartItems, removeFromCart } = React.useContext(StoreContext);

//   const navigate = useNavigate()

//   return (
//     <>
//         <div className="flex flex-col max-w-5xl mx-auto my-10 border rounded shadow">
//             <div className="grid grid-cols-6 gap-4 p-4 font-bold items-center justify-center">  
//                 <p>Items</p>
//                 <p>Title</p>
//                 <p>Price</p>
//                 <p>Quantity</p>
//                 <p>Total</p>
//                 <p>Remove</p>
//             </div>
//             <br />
//             <hr />
//             <div className="">
//             {food_list.map((item, index) => {
//                 if(cartItems[item._id] > 0){
//                     return (
//                         <>
//                         <div className="grid grid-cols-6 gap-4 p-4 items-center bg-gray-100 text-gray-600" key={index}>
//                             <img className="w-16 h-16 object-cover" src={item.image} alt="" />
//                             <p>{item.name}</p>
//                             <p>${item.price}</p>
//                             <p>{cartItems[item._id]}</p>
//                             <p>${item.price * cartItems[item._id]}</p>
//                             <button className="bg-red-500 text-white font-bold p-1 rounded cursor-pointer " onClick={() => removeFromCart(item._id)}>x</button>
//                         </div>
//                         <hr className=" border-gray-300" />
//                         </>
//                     );
//                 }

//             })}
//             </div>

//             <div className="p-4 flex flex-col justify-end items-end gap-2 ">
//               <h2 className="text-lg font-bold">Cart Totals</h2>
//                 <h2 className="text-lg font-bold">Total: ${Object.keys(cartItems).reduce((total, id) => {
//                     const item = food_list.find(item => item._id === id);
//                     return total + (item.price * cartItems[id]);
//                 }, 0)}</h2>
//                 <p className="">Delivery <span className="font-bold">Free</span></p>
//                 <button onClick={() => navigate("/PlaceOrder")} className="bg-blue-500 text-white p-2 rounded mt-2">Proceed to Checkout</button>
//             </div>
//         </div>
//     </>
//   );
// }

// export default Cart;







