import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

function YourOrder() {
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [filter, setFilter] = useState('all')
  const [loading, setLoading] = useState(true)
  const [expandedOrder, setExpandedOrder] = useState(null)

  // Mock data - replace with API call
  const mockOrders = [
    {
      id: '#ORD-001',
      date: '2024-01-15',
      status: 'delivered',
      total: 45.99,
      items: [
        { name: 'Margherita Pizza', qty: 2, price: 12.99 },
        { name: 'Caesar Salad', qty: 1, price: 8.99 }
      ],
      restaurant: 'Italian Kitchen',
      deliveryTime: '30 mins',
      rating: 5
    },
    {
      id: '#ORD-002',
      date: '2024-01-14',
      status: 'delivered',
      total: 32.50,
      items: [
        { name: 'Chicken Burger', qty: 2, price: 10.99 },
        { name: 'Fries', qty: 2, price: 4.99 }
      ],
      restaurant: 'Burger Palace',
      deliveryTime: '25 mins',
      rating: 4
    },
    {
      id: '#ORD-003',
      date: '2024-01-13',
      status: 'cancelled',
      total: 28.75,
      items: [
        { name: 'Pad Thai', qty: 1, price: 12.99 }
      ],
      restaurant: 'Thai Express',
      deliveryTime: '-',
      rating: 0
    },
    {
      id: '#ORD-004',
      date: '2024-01-12',
      status: 'pending',
      total: 55.30,
      items: [
        { name: 'Sushi Combo', qty: 1, price: 24.99 },
        { name: 'Miso Soup', qty: 2, price: 5.99 }
      ],
      restaurant: 'Sushi Haven',
      deliveryTime: '35 mins',
      rating: 0
    }
  ]

  useEffect(() => {
    // Simulate API call
    setLoading(true)
    setTimeout(() => {
      setOrders(mockOrders)
      setLoading(false)
    }, 500)
  }, [])

  const filteredOrders = orders.filter(order => {
    if (filter === 'all') return true
    return order.status === filter
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'delivered':
        return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800'
      case 'pending':
        return 'bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800'
      case 'cancelled':
        return 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800'
      default:
        return 'bg-gray-50 dark:bg-gray-800 border-gray-200 dark:border-gray-700'
    }
  }

  const getStatusBadge = (status) => {
    switch (status) {
      case 'delivered':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-200 text-xs sm:text-sm font-semibold">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            Delivered
          </span>
        )
      case 'pending':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-200 text-xs sm:text-sm font-semibold">
            <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Pending
          </span>
        )
      case 'cancelled':
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-red-100 dark:bg-red-900/50 text-red-800 dark:text-red-200 text-xs sm:text-sm font-semibold">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
            Cancelled
          </span>
        )
      default:
        return null
    }
  }

  const renderStars = (rating) => {
    return (
      <div className="flex gap-1">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-4 h-4 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 dark:bg-black py-8 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 text-orange-500 hover:text-orange-600 font-medium text-sm sm:text-base mb-4 transition"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Home
          </button>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-2">
            Your Orders
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track and manage all your orders in one place
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mb-8 flex flex-wrap gap-3">
          {[
            { value: 'all', label: 'All Orders' },
            { value: 'pending', label: 'Pending' },
            { value: 'delivered', label: 'Delivered' },
            { value: 'cancelled', label: 'Cancelled' }
          ].map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`px-4 sm:px-6 py-2 rounded-lg font-medium text-sm transition duration-200 ${
                filter === btn.value
                  ? 'bg-orange-500 text-white shadow-md'
                  : 'bg-white  border border-gray-200 dark:border-gray-700 hover:border-orange-300'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="text-center">
              <svg className="animate-spin h-12 w-12 text-orange-500 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              <p className="text-gray-600 dark:text-gray-400">Loading your orders...</p>
            </div>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
            <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No orders found</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {filter === 'all' 
                ? 'You haven\'t placed any orders yet. Start ordering now!' 
                : `No ${filter} orders at the moment.`}
            </p>
            <button
              onClick={() => navigate('/menu')}
              className="px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition"
            >
              Browse Menu
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`border-2 rounded-lg overflow-hidden transition-all duration-300 ${getStatusColor(order.status)}`}
              >
                {/* Order Header */}
                <div className="p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">
                        {order.id}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                        {new Date(order.date).toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long', 
                          day: 'numeric' 
                        })}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-3">
                      {getStatusBadge(order.status)}
                    </div>
                  </div>

                  {/* Order Summary */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">Restaurant</p>
                      <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mt-1">
                        {order.restaurant}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">Delivery Time</p>
                      <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mt-1">
                        {order.deliveryTime}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">Items</p>
                      <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white mt-1">
                        {order.items.length} item{order.items.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                    
                    <div>
                      <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 font-medium">Total</p>
                      <p className="text-sm sm:text-base font-bold text-orange-600 dark:text-orange-400 mt-1">
                        ${order.total.toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {/* Expand Button */}
                  <button
                    onClick={() => setExpandedOrder(expandedOrder === order.id ? null : order.id)}
                    className="w-full sm:w-auto px-4 py-2 text-sm font-medium text-orange-600 dark:text-orange-400 hover:text-orange-700 dark:hover:text-orange-300 transition flex items-center gap-2"
                  >
                    {expandedOrder === order.id ? 'Hide Details' : 'View Details'}
                    <svg 
                      className={`w-4 h-4 transition-transform ${expandedOrder === order.id ? 'rotate-180' : ''}`} 
                      fill="none" 
                      stroke="currentColor" 
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </button>
                </div>

                {/* Expanded Details */}
                {expandedOrder === order.id && (
                  <div className="border-t border-current border-opacity-20 p-4 sm:p-6 bg-black bg-opacity-5 dark:bg-white dark:bg-opacity-5">
                    <div className="mb-6">
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Order Items</h4>
                      <div className="space-y-3">
                        {order.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-center">
                            <div>
                              <p className="text-sm sm:text-base font-medium text-gray-900 dark:text-white">
                                {item.name}
                              </p>
                              <p className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
                                Qty: {item.qty}
                              </p>
                            </div>
                            <p className="text-sm sm:text-base font-semibold text-gray-900 dark:text-white">
                              ${(item.price * item.qty).toFixed(2)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Rating Section */}
                    {order.status === 'delivered' && (
                      <div className="mb-6 pb-6 border-b border-current border-opacity-20">
                        <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Rate Your Order</h4>
                        <div className="flex items-center gap-4">
                          {renderStars(order.rating)}
                          {order.rating === 0 && (
                            <button className="px-4 py-2 text-sm font-medium bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition">
                              Rate Now
                            </button>
                          )}
                          {order.rating > 0 && (
                            <span className="text-sm text-gray-600 dark:text-gray-400">
                              {order.rating}.0 / 5.0
                            </span>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-3">
                      <button className="flex-1 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition text-sm sm:text-base">
                        Reorder
                      </button>
                      <button className="flex-1 px-4 py-2 border-2 border-orange-500 text-orange-600 dark:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-900/20 font-semibold rounded-lg transition text-sm sm:text-base">
                        Get Help
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}

export default YourOrder