import React, { useContext, useMemo, useState } from 'react'
import { StoreContext } from './StortContects'
import { useNavigate } from 'react-router-dom'

function PlaceOrder() {
  const navigate = useNavigate()
  const { food_list = [], cartItems = {} } = useContext(StoreContext)

  // Form state
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

  // derived cart items
  const cartEntries = useMemo(() => {
    return food_list.filter((it) => cartItems[it._id] > 0).map((it) => ({
      ...it,
      qty: cartItems[it._id]
    }))
  }, [food_list, cartItems])

  const subtotal = useMemo(() => {
    return cartEntries.reduce((sum, it) => sum + ((it.price || 0) * (it.qty || 0)), 0)
  }, [cartEntries])

  const taxRate = 0.08
  const tax = +(subtotal * taxRate).toFixed(2)
  const deliveryFee = 0
  const total = +(subtotal + tax + deliveryFee).toFixed(2)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((s) => ({ ...s, [name]: value }))
    setError('')
  }

  const validate = () => {
    if (!form.firstName.trim() || !form.lastName.trim()) {
      setError('Please provide your full name.')
      return false
    }
    if (!/\S+@\S+\.\S+/.test(form.email)) {
      setError('Please enter a valid email.')
      return false
    }
    if (!form.street.trim() || !form.city.trim() || !form.zip.trim() || !form.country.trim()) {
      setError('Please complete your address.')
      return false
    }
    if (!/^[\d()+\-\s]{7,20}$/.test(form.phone)) {
      setError('Please provide a valid phone number.')
      return false
    }
    if (cartEntries.length === 0) {
      setError('Your cart is empty.')
      return false
    }
    return true
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    try {
      // TODO: replace with real API call
      await new Promise((r) => setTimeout(r, 900))
      // Proceed to payment page (replace route as needed)
      navigate('/payment', { state: { form, cartEntries, subtotal, tax, total } })
    } catch (err) {
      setError('Unable to proceed. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8">
      <form onSubmit={handleSubmit} className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Delivery Form */}
        <section className="lg:col-span-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4">Delivery Information</h2>

          {error && (
            <div className="mb-4 text-sm text-red-700 bg-red-50 dark:bg-red-900/30 dark:text-red-200 px-4 py-2 rounded">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
              required
              placeholder="First name"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
              required
              placeholder="Last name"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />

            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
              placeholder="Email"
              className="w-full col-span-1 sm:col-span-2 px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />

            <input
              name="street"
              value={form.street}
              onChange={handleChange}
              required
              placeholder="Street address"
              className="w-full col-span-1 sm:col-span-2 px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />

            <input
              name="city"
              value={form.city}
              onChange={handleChange}
              required
              placeholder="City"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="State / Province"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />

            <input
              name="zip"
              value={form.zip}
              onChange={handleChange}
              required
              placeholder="ZIP / Postal code"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />
            <input
              name="country"
              value={form.country}
              onChange={handleChange}
              required
              placeholder="Country"
              className="w-full px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />

            <input
              name="phone"
              type="tel"
              value={form.phone}
              onChange={handleChange}
              required
              placeholder="Phone number"
              className="w-full col-span-1 sm:col-span-2 px-3 py-2 rounded border text-white border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 text-sm focus:ring-2 focus:ring-orange-400"
            />
          </div>

          <div className="mt-6 flex justify-end">
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white rounded-lg font-semibold transition cursor-pointer"
            >
              {loading ? 'Processing...' : 'Proceed to Payment'}
            </button>
          </div>
        </section>

        {/* Right: Order Summary */}
        <aside className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg p-6 shadow-sm lg:sticky lg:top-6">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Cart Summary</h3>

          <div className="space-y-4 max-h-64 overflow-auto pr-2">
            {cartEntries.map((it) => (
              <div key={it._id} className="flex items-center gap-3">
                <img src={it.image} alt={it.name} className="w-14 h-14 object-cover rounded-md flex-shrink-0" />
                <div className="min-w-0">
                  <div className="flex justify-between items-center">
                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{it.name}</p>
                    <p className="text-sm text-gray-700 dark:text-gray-300">{currency.format(it.price)}</p>
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Qty: {it.qty}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-gray-100 dark:border-gray-700 pt-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Subtotal</span>
              <span className="font-medium">{currency.format(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Tax</span>
              <span className="font-medium">{currency.format(tax)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Delivery</span>
              <span className="font-medium">{deliveryFee === 0 ? 'Free' : currency.format(deliveryFee)}</span>
            </div>

            <div className="flex justify-between pt-3 border-t border-gray-100 dark:border-gray-700 text-base font-bold">
              <span>Total</span>
              <span className="text-orange-500">{currency.format(total)}</span>
            </div>
          </div>

          <div className="mt-4">
            <button
              type="button"
              onClick={() => navigate('/cart')}
              className="w-full px-3 py-2 border border-gray-200 dark:border-gray-700 rounded bg-white dark:bg-gray-900 text-sm hover:bg-gray-50 cursor-pointer"
            >
              Edit Cart
            </button>
          </div>
        </aside>
      </form>
    </main>
  )
}

export default PlaceOrder
// filepath: c:\Users\PC\OneDrive\Desktop\my first project\Food Delivery

















// import React, { useContext } from 'react'
// import { StoreContext } from './StortContects';

// function PlaceOrder() {
//      const { food_list, cartItems, removeFromCart } = useContext(StoreContext);
//   return (
//     <>
//     <form className='max-w-3xl mx-auto my-10 border rounded shadow p-8'>
//         <div className=''>
//             <div className='grid grid-cols gap-4'>
//                 <p className='font-bold'>Delivery Information</p>
//                 <div className='flex flex-wrap gap-5 '>
//                     <input className='border p-2 rounded ' type="text" placeholder="First Name" />
//                     <input className='border p-2 rounded ' type="text" placeholder="Last Name" />
//                 </div>

//                 <div  className='flex flex-wrap gap-5 '>
//                     <input className='border p-2 rounded ' type="email" placeholder='Email' />
//                     <input className='border p-2 rounded ' type="text" placeholder='Street' />
//                 </div>
//                 <div  className='flex flex-wrap gap-5 '>
//                     <input className='border p-2 rounded ' type="email" placeholder='City' />
//                     <input className='border p-2 rounded ' type="text" placeholder='State' />
//                 </div>
//                 <div  className='flex flex-wrap gap-5 '>
//                     <input className='border p-2 rounded ' type="email" placeholder='Zip Code' />
//                     <input className='border p-2 rounded ' type="text" placeholder='Country' />
//                 </div>
//                 <div>
//                     <input className='border p-2 rounded ' type="text" placeholder='phone No' />
//                 </div>
//                  <div className="p-4 flex flex-col justify-end items-end gap-2 ">
//               <h2 className="text-lg font-bold">Cart Totals</h2>
//                 <h2 className="text-lg font-bold">Total: ${Object.keys(cartItems).reduce((total, id) => {
//                     const item = food_list.find(item => item._id === id);
//                     return total + (item.price * cartItems[id]);
//                 }, 0)}</h2>
//                 <p className="">Delivery <span className="font-bold">Free</span></p>
//                 <button onClick={() => navigate("/PlaceOrder")} className="bg-blue-500 text-white p-2 rounded mt-2">Proceed to payment</button>
//             </div>

//             </div>
//         </div>
//     </form>
//     </>
//   )
// }

// export default PlaceOrder