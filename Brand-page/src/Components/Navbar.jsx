import React from 'react'

const Navbar = () => {
    return (

        <nav className=' [font-family:Poppins,sans-serif] flex justify-between mx-auto max-w-[1280px] h-[72px] px-8 items-center'>
            <div className='logo'>
                <img src="/Images/brand_logo.png" alt="#" />
            </div>
            <ul className='flex gap-[24px]'>
                <li><a className=' hover:bg-black duration-300  p-2 hover:text-white rounded-md hover:scale-110 transition-all' href="#">Menu</a></li>
                <li><a className='hover:bg-black duration-300 transition-all p-2 hover:text-white rounded-md' href="#">Location</a></li>
                <li><a className='hover:bg-black duration-300 transition-all p-2 hover:text-white rounded-md' href="#">About</a></li>
                <li><a className='hover:bg-black duration-300 transition-all p-2 hover:text-white rounded-md' href="#">Contact</a></li>
            </ul>
            <button className='py-[6px] px-[16px] bg-[#D01C28] border border-radius rounded-sm border-none outline-none [text-shadow:1px_1px_2px_rgba(0,0,0,0.5)] hover:scale-110 transform transition-all duration-300'>Login</button>
        </nav>


    ) 
}

export default Navbar