import React from 'react'

const Hero = () => {
    return (
        <main className='flex items-center justify-center h-[calc(100vh-92px)]  m-0'>
            <div className='max-w-[595px]'>
                <h1 className='text-[108px] font-extrabold leading-[102px]'>YOUR FEET
                    DESERVE
                    THE BEST</h1>
                <p className='font-semibold text-[#5A5959] text-[16px] max-w-[404px] leading-tight'>YOUR FEET DESERVE THE BEST AND WE ARE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE ARE HERE TO HELP YOU WITH OUR SHOES.</p>
                <div className='flex gap-10 mt-5'>
                    <button className='bg-[#D01C28] py-[6px] px-[16px] text-[24px]'>Shop Now</button>
                    <button className='bg-transparent py-[6px] px-[16px] border border-black text-[24px]' >Category</button>
                </div>
                <div>
                    <p className='mb-2'>Also Available On</p>
                    <div className='flex'>
                        <img src="/Images/amazon.png" alt="#" />
                        <img src="/Images/flipkart.png" alt="" />
                    </div>
                </div>
            </div>
            <div className='max-w-[530px]'>
                <img src="/Images/shoe_image.png" alt="" />
            </div>
        </main>
    )
}

export default Hero