import React from 'react'

const Navigation = () => {
    return (
        <nav className='[font-family:Poppins,sans-serif] flex justify-between px-8 items-center max-h-[72px] max-w-[1280px] mx-auto'>
            <div>
                <img src="../../public/Images/Frame 2 1.png" alt="logo" />
            </div>
            <ul className='flex gap-[24px] '>
                <li><a className='hover:bg-black duration-300  p-2 hover:text-white rounded-md  transition-all ' href="#">Home</a></li>
                <li><a className='hover:bg-black duration-300  p-2 hover:text-white rounded-md  transition-all ' href="#">Menu</a></li>
                <li><a className='hover:bg-black duration-300  p-2 hover:text-white rounded-md  transition-all ' href="#">Services</a></li>
            </ul>
        </nav>
    )
}

export default Navigation