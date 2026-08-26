import React from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../contexts/CartContext'

function Navbar() {

const {cart}=useCart();

const countcart=cart.reduce((total,item)=>total+item.quantity,0);

  return (
    <nav className='bg-blue-600 w-full h-20 sticky top-0'>
        <h1 className='ml-10 text-white text-2xl font-bold'>My-Web</h1>
        <div className='flex justify-center gap-10'>
            <Link to={"/"} className='text-white font-bold text-lg hover:text-black'>Home</Link>
            <Link to={"/products"} className='text-white font-bold text-lg hover:text-black'>Products</Link>
            <Link to={"/about"} className='text-white font-bold text-lg hover:text-black'>About</Link>
            <Link to={"/contact"} className='text-white font-bold text-lg hover:text-black'>Contact</Link>
            <Link to={"/cart"} className='relative bg-gray-600 p-1 w-16 rounded-lg text-white hover:bg-gray-400 text-center'>
            {countcart>0 && (
              <span className='absolute bg-red-600 p-1 rounded-full w-5 h-5 -top-2 -right-2 flex justify-center items-center'>
                {countcart}
              </span>
            )}
              Cart
            </Link>
            <Link className='bg-gray-600 p-1 w-20 rounded-lg text-white hover:bg-gray-400 text-center'>Login</Link>
        </div>
    </nav>
  )
}

export default Navbar
