"use client"
import React, { useState } from 'react';
import { FaShoppingCart, FaBars, FaTimes } from 'react-icons/fa';
const Navbar = () => {
  const [open, setOpen] = useState(false)
  return (
    <nav className=' text-white py-4 px-8 w-full flex md:items-center z-50 md:opacity-70 bg-black fixed'>
        <a className='hidden md:flex' href="/"><img src='/images/restaurant-building.png' className='w-10 z-10'/></a>
        <ul className="max-w-[1240px] w-full mx-auto px-8 hidden md:flex justify-between items-center text-xl">
            <li><a href="/" className="hover:text-cyan-400">Home</a></li>
            <li><a href="#menu" className="hover:text-cyan-400">Menu</a></li>
            <li><a href="#about" className="hover:text-cyan-400">About</a></li>
            <li><a href="#contact" className="hover:text-cyan-400">Contact</a></li>
        </ul>
       <a className="hidden md:flex" href="/cart"><FaShoppingCart size={40}/></a>
       <div className="md:hidden cursor-pointer" onClick={() => setOpen(!open)}>
        {open ? <FaTimes size={30} /> : <FaBars size={30} />}
      </div>

      {open && (
        <div className="absolute top-full left-0 w-full bg-black text-white flex flex-col items-center text-xl md:hidden">
          <a href="/"  className="w-full block text-center py-2 hover:bg-cyan-400" onClick={() => setOpen(false)}>Home</a>
          <a href="#menu"  className="w-full block text-center py-2 hover:bg-cyan-400" onClick={() => setOpen(false)}>Menu</a>
          <a href="#about"  className="w-full block text-center py-2 hover:bg-cyan-400" onClick={() => setOpen(false)}>About</a>
          <a href="#contact"  className="w-full block text-center py-2 mb-2 hover:bg-cyan-400" onClick={() => setOpen(false)}>Contact</a>

          <a href="/cart"  className="mb-4" onClick={() => setOpen(false)}>
            <FaShoppingCart size={30} />
          </a>
        </div>
      )}
    </nav>

  )
}

export default Navbar