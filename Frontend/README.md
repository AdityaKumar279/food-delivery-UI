# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.



explore menu *******

import React, { useMemo } from 'react'
import { menu_list } from '../assets/frontend_assets/assets'

function ExploreMenu({ category, setCategory }) {
  const items = useMemo(() => menu_list || [], [])

  const toggleCategory = (name) => {
    setCategory(prev => (prev === name ? 'All' : name))
  }

  const handleKey = (e, name) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleCategory(name)
    }
  }

  return (
    <section className="py-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Explore Our Menu</h2>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">Discover a variety of delicious dishes crafted just for you.</p>
      </div>

      <div
        role="listbox"
        aria-label="Menu categories"
        className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 py-2 touch-pan-x"
      >
        {items.map((item, idx) => {
          const name = item.menu_name ?? `item-${idx}`
          const selected = category === item.menu_name
          return (
            <button
              key={name}
              type="button"
              role="option"
              aria-selected={selected}
              onClick={() => toggleCategory(item.menu_name)}
              onKeyDown={(e) => handleKey(e, item.menu_name)}
              className={`flex-shrink-0 snap-start w-36 sm:w-44 md:w-48 p-4 rounded-2xl border transition-transform transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-orange-400 ${
                selected
                  ? 'bg-orange-50 border-orange-300 shadow'
                  : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700'
              }`}
            >
              <div className="w-full h-24 mb-2 rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-700 flex items-center justify-center">
                <img
                  src={item.menu_image}
                  alt={item.menu_name || 'menu item'}
                  className="w-full h-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="text-sm font-medium text-center text-gray-800 dark:text-gray-100 truncate">
                {item.menu_name}
              </div>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default ExploreMenu
