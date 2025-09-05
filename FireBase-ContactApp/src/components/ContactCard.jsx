import { deleteDoc, doc } from 'firebase/firestore'
import React from 'react'
import { HiOutlineUserCircle } from "react-icons/hi"
import { IoMdTrash } from "react-icons/io"
import { RiEditCircleLine } from "react-icons/ri"
import { db } from '../config/firebase'
import AddAndUpdateContact from './AddAndUpdateContact'
import useDisclouse from '../hooks/useDisclouse'
import { toast } from 'react-toastify'

const ContactCard = ({ contact }) => {
    const {isOpen,onClose,onOpen}=useDisclouse();
    // const [isUpdate,setIsUpdate]=useState(false);
    const deleteContact = async (id) => {

        try {
            await deleteDoc(doc(db, "contacts", id));
            toast.success("Contact Deleted Successfully");
        } catch (error) {
            console.log(error);
        }
    }
    return (
        <>
            <div key={contact.id} className="flex bg-yellow h-[54px] rounded-md items-center justify-between p-2">
                <div className="flex gap-3">
                    <HiOutlineUserCircle className="text-orange text-5xl" />
                    <div className="">
                        <h2 className="text-4 font-medium">{contact.name}</h2>
                        <p className="text-[14px] font-normal">{contact.email}</p>
                    </div>
                </div>

                <div className="flex">
                    <RiEditCircleLine className="text-3xl cursor-pointer hover:scale-110 transition-all ease-in duration-200" onClick={onOpen}/>
                    <IoMdTrash onClick={() => deleteContact(contact.id)} className="text-3xl text-[#5F00D9] cursor-pointer hover:scale-110 transition-all ease-in duration-200" />
                </div>
            </div>
            <AddAndUpdateContact isUpdate contact={contact} isOpen={isOpen} onClose={onClose}/>
        </>

    )
}

export default ContactCard