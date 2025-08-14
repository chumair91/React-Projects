import React from 'react'
import Button from '../Button/Button'
import { MdMessage } from 'react-icons/md'
import { BiPhoneCall } from 'react-icons/bi'
import { HiMail } from 'react-icons/hi'
import { useState } from 'react'

const ContactForm = () => {

 const [name, setName] = useState("");
 const [email, setEmail] = useState("");
 const [text, setText] = useState("");

const submitHandler=(e)=>{
    e.preventDefault()
    console.log(e.target[0].value);
    console.log(e.target[1].value);
    console.log(e.target[2].value);
    
  
    
}
    return (
        <section className='[font-family:Poppins,sans-serif] max-w-[1040px] mx-auto px-8 flex '>
            <div className='flex flex-col gap-5 '>
                <div className='flex gap-8'>
                    <Button  text="Via Support Chat" icon={<MdMessage fontSize="23px" />} />
                    <Button text="Via Call" icon={<BiPhoneCall fontSize="23px" />} />
                </div>
                <div >
                    <Button text="Via Email Form" icon={<HiMail fontSize="23px" />} isOutline={true} />
                </div>
                <div className='px-2'>
                    <form onSubmit={(e)=>{
                     submitHandler(e);
                    }} className='flex flex-col gap-3'>
                        <div className='flex flex-col w-full relative'>
                            <input className='peer border h-10 px-2' type="text" name='name' value={name} onChange={(e)=>setName(e.target.value)} />
                            <label className='absolute -top-3 left-2 bg-white px-2 peer-focus:text-[#838282] transition-all duration-300 text-[14px]' htmlFor="name">Name</label>
                        </div>
                        <div className='flex flex-col w-full relative'>
                            <input className='peer border h-10 px-2' type="email" name='email' value={email} onChange={(e)=>setEmail(e.target.value)} />
                            <label className='absolute -top-3 left-2 bg-white px-2 peer-focus:text-[#838282] transition-all duration-300 text-[14px]' htmlFor="email">Email</label>
                        </div>
                        <div className='flex flex-col w-full relative'>
                            <textarea className='peer border py-1  px-2' name='text' rows="4" value={text} onChange={(e)=>setText(e.target.value)} />
                            <label className='absolute -top-3 left-2 bg-white px-2 peer-focus:text-[#838282] transition-all duration-300 text-[14px]' htmlFor="text">Text</label>
                        </div>
                        <div className='flex justify-end'>
                            <Button text="Submit" type="submit"/>
                        </div>
                    </form>
                </div>

            </div>
            <div>
                <img src="../../../public/Images/Service 24_7-pana 1.svg" alt="" />
            </div>
        </section>
    )
}

export default ContactForm