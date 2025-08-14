import React from 'react'
import Navigation from './Components/Navigation/Navigation'
import ContactHeader from './Components/ContactHeader/ContactHeader'
import ContactForm from './Components/ContactForm/ContactForm'
const App = () => {
  return (
    <div >
      <Navigation />
      <main className='flex flex-col h-[calc(100vh-82px)]'>
        <ContactHeader className='max-h-[72px]' />
        <ContactForm />
      </main>

    </div>
  )
}

export default App