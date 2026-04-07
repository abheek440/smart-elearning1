import React from 'react'
import { Link, useLocation } from 'react-router-dom'

const Navbar = () => {
  const location = useLocation()

  return (
    <div className='bg-white shadow-md'>
      <div className='flex justify-between items-center px-6 py-4 max-w-6xl mx-auto'>
        <h1 className='text-2xl font-bold text-blue-600'>smart e-learning</h1>
        <ul className='flex gap-6 text-gray-700 font-medium'>
          {['/', '/about', '/contact', '/service'].map((path, i) => {
            const labels = ['Home', 'About', 'Contact', 'Service']
            return (
              <li key={path}>
                <Link
                  to={path}
                  className={`hover:text-blue-600 cursor-pointer transition-colors ${
                    location.pathname === path ? 'text-blue-600 font-semibold' : ''
                  }`}
                >
                  {labels[i]}
                </Link>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

export default Navbar
