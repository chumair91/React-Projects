import React from 'react'
import { MdMessage } from 'react-icons/md'
MdMessage
const Button = ({isOutline,icon,text,...rest}) => {
    return (
        <button {...rest} className={isOutline ? ' flex bg-transparent min-w-[472px] text-black py-2.5 px-[18px] rounded-[4px] items-center gap-[8px] text-4 justify-center border-2 cursor-pointer' : 'flex  bg-[#000000] text-white py-2.5 px-[18px] rounded-[4px] items-center gap-[8px] text-4 min-w-[220px] justify-center active:bg-transparent active:text-black active:border transition-all duration-200 active:text-4 active:py-2.5'}
        >
            {icon} {text}
        </button>
      
    )
}

export default Button