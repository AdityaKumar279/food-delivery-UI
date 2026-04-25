import React, { useState, useMemo } from 'react'
import { menu_list, food_list } from '../assets/frontend_assets/assets'
import Card from '../Screens/Card'

function Menu() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')

  // Filter and sort foods
  const filteredFoods = useMemo(() => {
    let filtered = food_list

    // Filter by category
    if (selectedCategory !== 'All') {
      filtered = filtered.filter(food => food.category === selectedCategory)
    }

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(food =>
        food.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        food.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }

    // Sort
    const sorted = [...filtered]
    switch (sortBy) {
      case 'price-low':
        sorted.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        sorted.sort((a, b) => b.price - a.price)
        break
      case 'name':
        sorted.sort((a, b) => a.name.localeCompare(b.name))
        break
      default:
        break
    }

    return sorted
  }, [selectedCategory, searchQuery, sortBy])

  return (
    <main className="min-h-screen bg-gray-50 ">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 to-orange-600 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">Our Menu</h1>
          <p className="text-lg sm:text-xl text-orange-100 max-w-2xl mx-auto">
            Explore our delicious collection of dishes from different categories. Find your favorite meal today!
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          
          {/* Filters Section */}
          <div className="mb-8 space-y-4 sm:space-y-0">
            
            {/* Search Bar */}
            <div className="relative mb-6">
              <input
                type="text"
                placeholder="Search by dish name or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-4 sm:px-6 py-3 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white   placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
              <svg className="absolute right-4 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Filters Row */}
            <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between">
              {/* Sort Dropdown */}
              <div className="flex-1 sm:flex-none">
                <label htmlFor="sort" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 sm:mb-0 sm:sr-only">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border-2 border-gray-200 dark:border-gray-700 bg-white  focus:outline-none focus:ring-2 focus:ring-orange-500"
                >
                  <option value="name">Sort by Name</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                </select>
              </div>

              {/* Results Counter */}
              <div className="text-sm text-gray-600 dark:text-gray-600">
                Showing <span className="font-semibold text-gray-900 dark:text-white">{filteredFoods.length}</span> dishes
              </div>
            </div>
          </div>

          {/* Category Navigation */}
          <div className="mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Categories</h2>
            
            <div className="flex gap-2 overflow-x-auto pb-3 snap-x snap-mandatory scroll-smooth">
              {/* All Categories Button */}
              <button
                onClick={() => setSelectedCategory('All')}
                className={`flex-shrink-0 snap-start px-6 py-2 rounded-full font-medium text-sm transition-all duration-200 whitespace-nowrap border-2 ${
                  selectedCategory === 'All'
                    ? 'bg-orange-500 border-orange-500 text-white shadow-md'
                    : 'bg-white border-gray-300 dark:border-gray-700  hover:border-orange-400'
                }`}
              >
                All
              </button>

              {/* Category Buttons */}
              {menu_list.map((menu) => (
                <button
                  key={menu.menu_name}
                  onClick={() => setSelectedCategory(menu.menu_name)}
                  className={`flex-shrink-0 snap-start px-6 py-2 rounded-full font-medium text-sm transition-all duration-200 whitespace-nowrap border-2 flex items-center gap-2 ${
                    selectedCategory === menu.menu_name
                      ? 'bg-orange-500 border-orange-500 text-white shadow-md'
                      : 'bg-white dark:bg-gra-800 border-gray-300 dark:border-gray-700  hover:border-orange-400'
                  }`}
                >
                  <img src={menu.menu_image} alt={menu.menu_name} className="w-4 h-4 object-contain" />
                  {menu.menu_name}
                </button>
              ))}
            </div>
          </div>

          {/* No Results State */}
          {filteredFoods.length === 0 ? (
            <div className="text-center py-16">
              <svg className="mx-auto h-16 w-16 text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4v.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No dishes found</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Try adjusting your search or filters
              </p>
              <button
                onClick={() => {
                  setSearchQuery('')
                  setSelectedCategory('All')
                }}
                className="px-6 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg font-medium transition"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <>
              {/* Food Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredFoods.map((food) => (
                  <Card
                    key={food._id}
                    id={food._id}
                    name={food.name}
                    image={food.image}
                    description={food.description}
                    price={food.price}
                  />
                ))}
              </div>

              {/* Load More Button */}
              <div className="text-center mt-12">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Showing all {filteredFoods.length} available dishes
                </p>
              </div>
            </>
          )}
        </div>
      </section>

      {/* Category Info Cards */}
      <section className="bg-white dark:bg-gra-800 py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900  mb-12 text-center">
            Our Categories
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {menu_list.map((menu) => (
              <div
                key={menu.menu_name}
                onClick={() => setSelectedCategory(menu.menu_name)}
                className="group cursor-pointer bg-gray-50  rounded-lg overflow-hidden border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
              >
                <div className="h-40 overflow-hidden bg-gray-200 dark:bg-gray-700">
                  <img
                    src={menu.menu_image}
                    alt={menu.menu_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-4 text-center">
                  <h3 className="text-lg font-semibold text-gray-900 ">
                    {menu.menu_name}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-500 mt-2">
                    Explore our delicious {menu.menu_name.toLowerCase()} selection
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}

export default Menu