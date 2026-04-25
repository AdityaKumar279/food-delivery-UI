import React, { useMemo, useRef } from 'react'
import { menu_list } from '../assets/frontend_assets/assets'

function ExploreMenu({ category, setCategory }) {
  const scrollContainerRef = useRef(null)
  const items = useMemo(() => menu_list || [], [])

  const handleCategoryChange = (name) => {
    setCategory(prev => (prev === name ? 'All' : name))
  }

  const handleKey = (e, name) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      handleCategoryChange(name)
    }
  }

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-6 lg:px-8 bg-gray-100 ">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">
            Explore Our Menu
          </h2>
          <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Discover a variety of delicious dishes crafted just for you. Choose your favorite category to get started.
          </p>
        </div>

        {/* Menu Categories Scroll */}
        <div
          ref={scrollContainerRef}
          role="listbox"
          aria-label="Menu categories"
          className="flex gap-3 sm:gap-4 overflow-x-auto pb-4 px-2 snap-x snap-mandatory scroll-smooth"
          style={{
            scrollBehavior: 'smooth',
            WebkitOverflowScrolling: 'touch'
          }}
        >
          {/* All Categories Button */}
          {/* <button
            type="button"
            onClick={() => setCategory('All')}
            className={`flex-shrink-0 snap-start px-6 sm:px-8 py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-200 whitespace-nowrap border-2 ${
              category === 'All'
                ? 'bg-orange-500 border-orange-500 text-white shadow-md'
                : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-gray-900 dark:text-white hover:border-orange-400 hover:bg-orange-50 dark:hover:bg-gray-700'
            }`}
          >
            All
          </button> */}

          {/* Menu Items */}
          {items.map((item, idx) => {
            const name = item.menu_name ?? `item-${idx}`
            const selected = category === item.menu_name

            return (
              <button
                key={name}
                type="button"
                role="option"
                aria-selected={selected}
                onClick={() => handleCategoryChange(item.menu_name)}
                onKeyDown={(e) => handleKey(e, item.menu_name)}
                className={`flex-shrink-0 snap-start w-24 sm:w-28 md:w-32 transition-all duration-200 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:ring-offset-2 dark:focus:ring-offset-gray-900 rounded-2xl overflow-hidden border-2 group ${
                  selected
                    ? 'border-orange-500 shadow-md'
                    : 'border-gray-200 dark:border-gray-700 hover:border-orange-300'
                }`}
              >
                {/* Image Container */}
                <div className="w-full h-20 sm:h-24 md:h-28 bg-gray-100 dark:bg-gray-700 overflow-hidden flex items-center justify-center">
                  <img
                    src={item.menu_image}
                    alt={item.menu_name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>

                {/* Label */}
                <div className={`p-2 text-center transition-all duration-200 ${
                  selected
                    ? 'bg-orange-50 dark:bg-orange-900/20'
                    : 'bg-white dark:bg-gray-800'
                }`}>
                  <p className={`text-xs sm:text-sm font-semibold truncate ${
                    selected
                      ? 'text-orange-600 dark:text-orange-400'
                      : 'text-gray-700 dark:text-gray-300'
                  }`}>
                    {item.menu_name}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Scrollbar Indicator */}
        <div className="flex justify-center mt-4 gap-1">
          {Array.from({ length: Math.ceil(items.length / 4) }).map((_, i) => (
            <div
              key={i}
              className="h-1.5 w-1.5 rounded-full bg-gray-300 dark:bg-gray-600 transition-all duration-300"
            />
          ))}
        </div>
      </div>

      {/* Custom Scrollbar Styles */}
      <style>{`
        /* Hide scrollbar but keep scroll functionality */
        section > div > div:nth-child(2) {
          scrollbar-width: thin;
          scrollbar-color: #f97316 #f3f4f6;
        }

        section > div > div:nth-child(2)::-webkit-scrollbar {
          height: 6px;
        }

        section > div > div:nth-child(2)::-webkit-scrollbar-track {
          background: #f3f4f6;
          border-radius: 10px;
        }

        section > div > div:nth-child(2)::-webkit-scrollbar-thumb {
          background: #f97316;
          border-radius: 10px;
        }

        section > div > div:nth-child(2)::-webkit-scrollbar-thumb:hover {
          background: #ea580c;
        }

        @media (prefers-color-scheme: dark) {
          section > div > div:nth-child(2)::-webkit-scrollbar-track {
            background: #1f2937;
          }
        }
      `}</style>
    </section>
  )
}

export default ExploreMenu









// import React from 'react'
// import { menu_list } from '../assets/frontend_assets/assets'

// function ExploreMenu({category, setCategory}) {
//   return (
//     <>
//       <h1>Explore Our Menu</h1>
//       <p>Discover a variety of delicious dishes crafted just for you.</p>

//       <div className='flex gap-4 justify-center items-center overflow-x-scroll'>
//       {menu_list.map((item, index) => {
//         return (
//           <div onClick={() => setCategory(prev => prev === item.menu_name ? 'All' : item.menu_name)} key={index} style={{ backgroundColor: category === item.menu_name ? '#f0f0f0' : '#fff' }} className='bg-white p-5 shadow cursor-pointer hover:shadow-lg rounded-full hover:scale-105  gap-5'>
//             <div className='  w-full  rounded-t-full'>
//               <img src={item.menu_image} alt={item.name} className='w-full h-auto object-cover  ' />
//             </div>

//             <h2 className='text-lg font-semibold text-center '>{item.menu_name}</h2>
//           </div>
//         )
//       })}
//     </div>
//     </>
//   )
// }


// export default ExploreMenu