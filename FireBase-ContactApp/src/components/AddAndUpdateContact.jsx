import React from 'react'
import Modal from './Modal'
import { ErrorMessage, Field, Form, Formik } from 'formik'
import { addDoc, collection, doc, updateDoc } from 'firebase/firestore'
import { db } from '../config/firebase'
import { toast } from 'react-toastify'
import * as Yup from 'yup';
const AddAndUpdateContact = ({ isOpen, onClose, isUpdate, contact }) => {

    const contactSchemaValidation = Yup.object().shape({
        name: Yup.string().required("Name Field Required"),
        email: Yup.string().email("invalid email Syntax").required("Email Field Required"),
    })

    const addContact = async (contact) => {
        try {
            const contactRef = collection(db, "contacts");
            await addDoc(contactRef, contact)

            toast.success("Contact added Successfully")
            // onclose()

        } catch (error) {
            console.log(error);
        }
    }

    const updateContact = async (contact, id) => {
        try {
            const contactRef = doc(db, "contacts", id);
            await updateDoc(contactRef, contact);

            toast.success("Contact Updated Successfully")
            // onClose()
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <Modal isOpen={isOpen} onClose={onClose}>
                <Formik
                    validationSchema={contactSchemaValidation}
                    initialValues={
                        isUpdate ? {
                            name: contact.name,
                            email: contact.email,
                        } : {
                            name: "",
                            email: "",
                        }
                    }
                    onSubmit={(values) => {
                        isUpdate ? updateContact(values, contact.id) : addContact(values);
                        onClose()
                    }}
                >
                    <Form className='flex flex-col gap-4'>
                        <div className='  flex flex-col gap-1 relative'>
                            <Field name="name" className="h-10 border peer p-5 text-[16px] bg-transparent" />
                            <label htmlFor="name" className='absolute -top-4 bg-white left-2 p-1 peer-focus:text-gray-400'>Name</label>
                            <div className='text-red-500 text-xs'>
                                <ErrorMessage name="name" />
                            </div>
                        </div>
                        <div className='  flex flex-col gap-1 relative'>
                            <Field name="email" className="h-10 border peer p-5 text-[16px] " />
                            <label htmlFor="email" className='absolute -top-4 bg-white left-2 p-1 peer-focus:text-gray-400'>Email</label>
                            <div className='text-red-500 text-xs'>
                                <ErrorMessage name="email" />
                            </div>
                        </div>
                        <button type='submit' className='bg-orange px-3 py-1.5 border self-end hover:bg-[#e6a52d] hover:scale-105 transition-all duration-200 ease-in-out rounded-md'>{isUpdate ? "UpdateContact" : "AddContact"}</button>
                    </Form>
                </Formik>
            </Modal>
        </div >
    )
}

export default AddAndUpdateContact