import React, { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Seller = ({logoutHandler}) => {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);
  
  const navigate = useNavigate();
  useEffect(()=>{
    setProducts(JSON.parse(localStorage.getItem("products")) ||[])
  },[])
  const handleSubmit = (e) => {
    e.preventDefault();
    const newList = { id:Date.now(), name, price };
    const updatedList = [...products, newList];
    setProducts(updatedList);
   
    setName("");
    setPrice("");
    localStorage.setItem("products", JSON.stringify(updatedList));
  }



  return (
    <div className='min-h-screen bg-gray-900 text-white relative'>
      
      {/* Top Header */}
      <div className="w-full flex justify-end items-center px-6 py-4 absolute top-0 left-0">
        <button
          onClick={logoutHandler}
          className='bg-red-500 px-4 py-2 rounded hover:bg-red-600 transition'
        >
          Logout
        </button>
      </div>

      {/* Centered Form */}
      <div className='flex flex-col h-screen justify-center items-center'>
        <form
          onSubmit={handleSubmit}
          className='bg-gray-800 p-8 rounded-lg shadow-lg flex flex-col gap-4 w-[300px]'
        >
          <div>
            <label htmlFor="name" className='block mb-1 font-semibold'>Write Name</label>
            <input
              type="text"
              id='name'
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className='w-full p-3 bg-slate-700 text-white rounded'
            />
          </div>

          <div>
            <label htmlFor="price" className='block mb-1 font-semibold'>Write Price</label>
            <input
              type="text"
              id='price'
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              className='w-full p-3 bg-slate-700 text-white rounded'
            />
          </div>

          <button
            type='submit'
            className='bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white transition'
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  )
}

export default Seller;
