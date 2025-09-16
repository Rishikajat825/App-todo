import React from 'react'

const Navbar = () => {
  return (
     <nav className='h-30% w-full bg-purple-600 border-grey rounded-sm flex justify-between items-center p-8 shadow-xl/30'>
      <h2 className='text-3xl text-white font-bold font-sans'>TODO-APP</h2>
      <button className=' px-4 py-2 bg-gray-900 text-purple-600 hover:bg-gray-200 cursor-pointer rounded-lg font-bold font-sans border-grey'>Theme</button>
    </nav>
  )
}

export default Navbar
