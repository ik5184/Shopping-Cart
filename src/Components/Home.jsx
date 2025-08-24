import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './Redux/CartSlice'
import Navbar from './Navbar'
import {addtoCart } from './Redux/CartSlice'
// import { toast } from 'react-toastify'


function Home() {

  const item = useSelector((state) => state.cart.allItem)
  const dispatch = useDispatch()
console.log(item)
  const Loading=useSelector((state)=>state.cart.isLoading)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [])

  const [filteredProducts, setFilteredProducts] = useState([]);

  function onChange(e) {
    const searchTerm = e.target.value.toLowerCase();
  
    const filtered = item.map((items,i) =>items.filter((product) =>
      product.title.toLowerCase().includes(searchTerm)
    ));
    
    setFilteredProducts(filtered);
}
  if(Loading) return <div className='flex justify-center items-center h-screen text-5xl text-cyan-700'>Loading......</div>

  return (
    <div className="">
      <Navbar onChange={onChange} />
      <h1 className="text-4xl font-bold text-center text-blue-700 mb-8">Our Products</h1>
      <div className="flex flex-wrap justify-center gap-6">
        {
           filteredProducts.length==0 ? item.map((item,i) =>item.map((items,index)=> (
            <div key={index} className="w-[45%] max-w-sm bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition duration-300">
              <img src={items.thumbnail} alt={items.title} className="w-full h-48 object-cover rounded-md mb-4" />
              <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">{items.title}</h2>
              <span className="text-green-600 font-bold text-xl mb-4 block text-center">₹{items.price}</span>
              <button onClick={()=>dispatch(addtoCart(items))}  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition block mx-auto cursor-pointer">Add to Cart</button>
            </div>
          ))):
          (
            filteredProducts.map((item,i) =>item.map((items,index)=> (
              <div key={index} className="w-[45%] max-w-sm bg-white rounded-lg shadow-md p-4 hover:shadow-xl transition duration-300">
                <img src={items.thumbnail} alt={items.title} className="w-full h-48 object-cover rounded-md mb-4" />
                <h2 className="text-lg font-semibold text-gray-800 mb-2 text-center">{items.title}</h2>
                <span className="text-green-700 font-bold text-xl mb-4 block text-center">₹{items.price}</span>
                <button onClick={()=>dispatch(addtoCart(items))} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition block mx-auto cursor-pointer">Add to Cart</button>
              </div>
            )))
          )
        }
      </div>
    </div>
  )
}

export default Home
