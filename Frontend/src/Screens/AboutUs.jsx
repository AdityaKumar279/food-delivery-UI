import React from 'react'
import { useNavigate } from 'react-router-dom'

function AboutUs() {
  const navigate = useNavigate()

  const values = [
    {
      icon: '🍎',
      title: 'Quality',
      description: 'We use only the freshest ingredients sourced from trusted local suppliers.'
    },
    {
      icon: '⚡',
      title: 'Speed',
      description: 'Fast delivery without compromising on the quality of your food.'
    },
    {
      icon: '❤️',
      title: 'Customer Care',
      description: 'Your satisfaction is our priority. We are here to help 24/7.'
    },
    {
      icon: '🌱',
      title: 'Sustainability',
      description: 'We are committed to eco-friendly practices and sustainable packaging.'
    }
  ]

  const team = [
    {
      name: 'Sarah Johnson',
      role: 'Founder & CEO',
      image: '👩‍💼',
      bio: 'Passionate about food and customer service with 15 years of experience.'
    },
    {
      name: 'Michael Chen',
      role: 'Head Chef',
      image: '👨‍🍳',
      bio: 'Expert culinary professional with international training and expertise.'
    },
    {
      name: 'Emma Williams',
      role: 'Operations Manager',
      image: '👩‍💼',
      bio: 'Ensures seamless delivery and excellent customer experience every day.'
    },
    {
      name: 'David Rodriguez',
      role: 'Marketing Director',
      image: '👨‍💼',
      bio: 'Creative strategist dedicated to building our brand and community.'
    }
  ]

  const stats = [
    { number: '500+', label: 'Daily Orders' },
    { number: '50+', label: 'Restaurant Partners' },
    { number: '10K+', label: 'Happy Customers' },
    { number: '4.8★', label: 'Average Rating' }
  ]

  return (
    <main className="min-h-screen bg-white dark:bg-gray-900">
      
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-500 via-orange-400 to-red-500 text-white py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6">
            About Tomato
          </h1>
          <p className="text-lg sm:text-xl text-orange-50 max-w-2xl mx-auto leading-relaxed">
            From our kitchen to your table – delivering happiness, one meal at a time.
          </p>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Image */}
            <div className="order-2 lg:order-1">
              <div className="bg-gradient-to-br from-orange-200 to-red-200 dark:from-orange-900 dark:to-red-900 rounded-2xl aspect-square flex items-center justify-center text-8xl">
                🍕
              </div>
            </div>

            {/* Content */}
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
                Our Story
              </h2>
              <div className="space-y-4 text-gray-600 dark:text-gray-300">
                <p className="text-base sm:text-lg leading-relaxed">
                  Founded in 2020, Tomato started with a simple mission: to bring delicious, fresh meals to your doorstep quickly and reliably. What began as a small kitchen has grown into a thriving food delivery platform serving thousands of customers daily.
                </p>
                <p className="text-base sm:text-lg leading-relaxed">
                  We partner with the finest local restaurants and chefs to ensure every meal meets our high standards of quality and freshness. Our commitment to excellence has made us a trusted name in food delivery.
                </p>
                <p className="text-base sm:text-lg leading-relaxed">
                  Today, we're proud to serve over 10,000 satisfied customers and continue expanding our network of restaurant partners to bring you more culinary options.
                </p>
              </div>

              <div className="mt-8">
                <button
                  onClick={() => navigate('/')}
                  className="px-8 py-3 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition duration-300 transform hover:scale-105"
                >
                  Order Now
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-orange-500 dark:text-orange-400 mb-2">
                  {stat.number}
                </div>
                <p className="text-sm sm:text-base text-gray-600 dark:text-gray-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Our Values
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              These core values guide every decision we make and every meal we deliver
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 border border-gray-200 dark:border-gray-700 text-center"
              >
                <div className="text-5xl mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Meet Our Team
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-base sm:text-lg">
              Passionate professionals dedicated to delivering excellence every single day
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className="bg-gradient-to-br from-orange-200 to-orange-100 dark:from-orange-900 dark:to-orange-800 h-48 flex items-center justify-center text-7xl">
                  {member.image}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-orange-500 dark:text-orange-400 font-medium text-sm mb-3">
                    {member.role}
                  </p>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-orange-50 dark:bg-orange-900/20">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            Our Mission & Vision
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-10">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-orange-500 dark:text-orange-400 mb-4">
                🎯 Our Mission
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To revolutionize the food delivery industry by providing exceptional service, quality food, and convenience to every customer. We strive to create meaningful connections between restaurants and food lovers.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 sm:p-8 border border-gray-200 dark:border-gray-700">
              <h3 className="text-2xl font-bold text-orange-500 dark:text-orange-400 mb-4">
                🌟 Our Vision
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To become the most trusted and loved food delivery platform globally, known for reliability, quality, and customer satisfaction. We envision a world where delicious food is accessible to everyone, anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Why Choose Tomato?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Fresh & Quality', desc: 'Premium ingredients and high-quality meal preparation' },
              { title: 'Fast Delivery', desc: 'Average 30-minute delivery time to your doorstep' },
              { title: '24/7 Support', desc: 'Round-the-clock customer service for your peace of mind' },
              { title: 'Affordable Pricing', desc: 'Competitive prices with regular discounts and offers' },
              { title: 'Wide Selection', desc: '500+ dishes from 50+ partner restaurants' },
              { title: 'Safe & Hygienic', desc: 'Strict hygiene standards and sanitization protocols' }
            ].map((item, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-gray-900 rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-200 dark:border-gray-700"
              >
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <svg className="h-6 w-6 text-orange-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-4">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 sm:py-20 lg:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-orange-500 to-red-500 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            Ready to Experience Great Food?
          </h2>
          <p className="text-lg text-orange-100 mb-8 max-w-2xl mx-auto">
            Join thousands of satisfied customers enjoying delicious meals delivered right to their doors.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/menu')}
              className="px-8 py-3 sm:py-4 bg-white text-orange-500 font-semibold rounded-lg hover:bg-orange-50 transition duration-300 transform hover:scale-105"
            >
              Browse Menu
            </button>
            <button
              onClick={() => navigate('/contact-us')}
              className="px-8 py-3 sm:py-4 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-orange-500 transition duration-300 transform hover:scale-105"
            >
              Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-900 text-center">
        <p className="text-gray-400">
          © 2024 Tomato Food Delivery. All rights reserved. | Delivering happiness since 2020
        </p>
      </section>
    </main>
  )
}

export default AboutUs