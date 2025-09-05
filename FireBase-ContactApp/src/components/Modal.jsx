import React from 'react'
import { createPortal } from 'react-dom'
import { AiOutlineClose } from 'react-icons/ai'

const Modal = ({ isOpen, onClose, children }) => {
  return createPortal(
    <>
      {isOpen &&
        <>
          <div className='relative z-60 min-h-[200px] bg-white max-w-[80%]  p-4 m-auto'>
            <div className='flex justify-end '>
              <AiOutlineClose onClick={onClose} className='text-2xl hover:text-gray hover:scale-110 transition-all duration-200' />
            </div>
            {children}
          </div>
          <div onClick={onClose} className='backdrop-blur-md h-screen w-screen absolute top-0 z-50' />
        </>

      }

    </>, document.getElementById("modal-root")
  )
}

export default Modal