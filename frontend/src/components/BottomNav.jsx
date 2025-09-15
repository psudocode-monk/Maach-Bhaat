import React from 'react'
import { NavLink } from 'react-router'

const BottomNav = () => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black border-t border-gray-800 text-white z-50" role="navigation" aria-label="Bottom">
      <div className="flex justify-around items-center h-14">
        <NavLink 
          to="/" 
          end 
          className={({ isActive }) => 
            `flex flex-col items-center justify-center text-xs transition-colors duration-200 ${
              isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
            }`
          }
        >
          <span className="w-6 h-6 flex items-center justify-center mb-0.5">
            {/* home icon */}
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 10.5 12 3l9 7.5"/>
              <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10"/>
            </svg>
          </span>
          <span>Home</span>
        </NavLink>

        <NavLink 
          to="/saved" 
          className={({ isActive }) => 
            `flex flex-col items-center justify-center text-xs transition-colors duration-200 ${
              isActive ? 'text-white font-semibold' : 'text-gray-400 hover:text-white'
            }`
          }
        >
          <span className="w-6 h-6 flex items-center justify-center mb-0.5">
            {/* bookmark icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z"/>
            </svg>
          </span>
          <span>Saved</span>
        </NavLink>
      </div>
    </nav>
  )
}

export default BottomNav
