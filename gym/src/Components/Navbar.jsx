import React from 'react'

function Navbar() {
  return (
    <nav className="bg-white px-8 py-4 shadow-sm">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
        <div className="flex items-center">
          <h2 className="text-2xl font-bold text-orange-500 tracking-wide font-stretch-105%">
            FlexFit
          </h2>
        </div>

      
        <ul className="flex gap-8 items-center">
          <li className="text-gray-900 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Home
          </li>
          <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Pricing
          </li>
          <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
            About us
          </li>
          <li className="text-gray-600 font-medium hover:text-orange-500 cursor-pointer transition-colors duration-300">
            Contact
          </li>
        </ul>

        {/* CTA Button */}
        <button className="bg-orange-500 text-white px-6 py-3 rounded-md font-medium hover:bg-orange-600 transition-colors duration-300 shadow-sm">
          Book a consultation
        </button>
      </div>
    </nav>
  )
}

export default Navbar