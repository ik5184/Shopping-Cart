import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {FaTrashAlt } from 'react-icons/fa'
import { decrementQty, incrementQty, removeFromCart } from './Redux/CartSlice'
import Navbar from './Navbar'
function CartComponent() {

const dispatch=useDispatch()

  const cartItems = useSelector((state) => state.cart.carts)

  const totalQuantity=cartItems.reduce((arr,curr)=>{
       return arr+curr.quantities;
  },0)

  const totalPrice=cartItems.reduce((arr,curr)=>{
     return arr+ curr.price*curr.quantities;
  },0)

 
  return (

    <>
    
    
      <Navbar/>
    <div className="bg-gray-100 min-h-screen p-6 ">
      
      <h1 className="text-3xl font-bold text-center text-blue-700 mb-6">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <p className="text-center text-gray-600">Your cart is empty.</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-md p-6">
          <div className="space-y-4">
            {cartItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between border-b pb-4">
                <div className="flex items-center space-x-4">
                  <img src={item.thumbnail} alt={item.title} className="w-20 h-20 object-cover rounded" />
                  <div>
                    <h2 className="text-lg font-semibold text-gray-800">{item.price}</h2>
                    <p className="text-green-600 font-bold">₹{item.title}</p>
                  </div>
                  <button
                    onClick={() => dispatch(decrementQty(item.id))}
                    className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    -
                  </button>
                  
                  <span className="px-4 py-1 bg-gray-200 rounded">{item.quantities}</span>
                  <button
                    onClick={() => dispatch(incrementQty(item.id))}
                    className="px-2 py-1 bg-green-500 text-white rounded hover:bg-green-600"
                  >
                    +
                  </button>
                  
                  <button
                    onClick={() => dispatch(removeFromCart(item.id))}
                    className="ml-4 text-red-600 hover:text-red-800"
                    title="Remove item"
                  >
                    <FaTrashAlt size={18} />
                  </button>


                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t pt-4 flex justify-between text-lg font-semibold text-gray-700">
            <span>Total Items:{totalQuantity} </span>
            <span>Total Price:{totalPrice.toFixed(2)} ₹</span>
          </div>
          <span className='flex justify-center items-center '><button className='bg-amber-800 mt-5 p-2 rounded-2xl cursor-pointer'>Click for Order</button></span>
        </div>
      )}
    </div>
    </>
  )
}

export default CartComponent
