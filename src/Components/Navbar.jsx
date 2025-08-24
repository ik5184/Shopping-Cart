import React from 'react'
import { FaShoppingCart } from 'react-icons/fa'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
function Navbar({onChange}) {

    const items=useSelector((state)=>state.cart.carts)

    const totalItemCart=items.reduce((acc,curr)=>{
        return acc+curr.quantities;
    },0)
  return (
    <nav className="bg-white shadow-md p-4 flex justify-between items-center">
      <div className="text-2xl font-bold text-blue-600">MyShop</div>
      <input onChange={onChange} className='border w-100 p-1' placeholder='search your product....' type="text" />
      <div className="flex items-center space-x-4">
        <Link to='/'>
       <button className="text-gray-700 hover:text-blue-600 transition">Home</button>
       </Link>
        <div className="relative">
            <Link to='/cart'><FaShoppingCart className="text-2xl text-gray-700 hover:text-blue-600 transition" />
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">{totalItemCart}</span>
            </Link>    
        </div>
      </div>
    </nav>
  )
}

export default Navbar
