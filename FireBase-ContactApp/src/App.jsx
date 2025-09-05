import { useEffect, useState } from "react"
import Navbar from "./components/Navbar"
import SearchBox from "./components/SearchBox"
import { collection, getDocs, onSnapshot } from "firebase/firestore"
import { db } from "./config/firebase"
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import ContactCard from "./components/ContactCard"
import Modal from "./components/Modal"
import AddAndUpdateContact from "./components/AddAndUpdateContact"
import useDisclouse from "./hooks/useDisclouse"
import NoContactFound from "./components/NoContactFound"


const App = () => {
  const filterContacts = (e) => {
    const value = e.target.value;
    // if (value === "") {
    //   setfilContacts(null);
    // }
    const contactsRef = collection(db, "contacts");
    onSnapshot(contactsRef, (snapshot) => {
      const contactLists = snapshot.docs.map((doc) => {
        return {
          id: doc.id,
          ...doc.data()
        }
      })
      const filteredContacts = contactLists.filter(contact => (
        contact.name.toLowerCase().includes(value.toLowerCase())
      ))
      setContacts(filteredContacts);
      // setfilContacts(filteredContacts);
      return filteredContacts;
    })
  }
  const [contacts, setContacts] = useState([]);
  // const [filContacts, setfilContacts] = useState([]);
  const { isOpen, onClose, onOpen } = useDisclouse();

  useEffect(() => {
    const getContacts = async () => {
      try {
        const contactsRef = collection(db, "contacts");

        onSnapshot(contactsRef, (snapshot) => {
          const contactLists = snapshot.docs.map((doc) => {
            return {
              id: doc.id,
              ...doc.data()
            }
          })

          contactLists.sort((a, b) => a.name.localeCompare(b.name))


          setContacts(contactLists);

          return contactLists;

        })
      } catch (error) {
        console.log(error);

      }
    }
    getContacts();
  }, [])

  return (
    <>
      <div className="max-w-[370px] mx-auto">
        <Navbar />
        <SearchBox onOpen={onOpen} filterContacts={filterContacts} />
        <div className="mt-2 flex flex-col gap-2">
          {contacts.length <= 0 ? <NoContactFound /> : contacts.map((contact) => (
            <ContactCard key={contact.id} contact={contact} />
          ))}
        </div>
      </div>
      <AddAndUpdateContact isOpen={isOpen} onClose={onClose} />
      <ToastContainer />
    </>


  )
}

export default App