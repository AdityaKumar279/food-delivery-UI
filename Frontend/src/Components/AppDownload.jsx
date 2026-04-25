// ...existing code...
import React from 'react'
import { assets } from '../assets/frontend_assets/assets'

function AppDownload() {
  return (
    <section className="my-10 p-6 sm:p-10 mx-4 sm:mx-8 bg-gradient-to-br from-blue-50 to-white rounded-xl shadow-md flex flex-col items-center text-center">
      <h3 className="text-xl sm:text-2xl font-semibold text-slate-900 mb-2">
        Get the Tomato App
      </h3>

      <p className="text-sm sm:text-base text-slate-600 max-w-xl mb-6">
        For a faster, personalized ordering experience — download the Tomato App.
        Order, track and enjoy exclusive offers right from your phone.
      </p>

      <div className="flex flex-col sm:flex-row items-center gap-4">
        <a
          href="https://play.google.com/store"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Tomato App on Google Play"
          className="inline-flex items-center gap-3 bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm hover:shadow-lg transform transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <img
            src={assets.play_store}
            alt="Get it on Google Play"
            className="h-10 w-auto object-contain"
            loading="lazy"
          />
          <span className="hidden sm:inline text-sm font-medium text-slate-900">
            Google Play
          </span>
        </a>

        <a
          href="https://www.apple.com/app-store/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Download Tomato App on the App Store"
          className="inline-flex items-center gap-3 bg-white border border-gray-200 px-4 py-2 rounded-lg shadow-sm hover:shadow-lg transform transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
        >
          <img
            src={assets.app_store}
            alt="Download on the App Store"
            className="h-10 w-auto object-contain"
            loading="lazy"
          />
          <span className="hidden sm:inline text-sm font-medium text-slate-900">
            App Store
          </span>
        </a>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Or scan the QR code on your device to open the store page.
      </p>
    </section>
  )
}

export default AppDownload
