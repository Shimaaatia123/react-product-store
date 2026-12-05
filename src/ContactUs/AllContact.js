import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PageHead from './PageHead'
import ContactPage from './ContactPage'
import { CartProvider } from 'react-use-cart'

function AllContact() {
  return (
    <CartProvider>
     <Navbar/>
     <PageHead/>
     <ContactPage/>
     <Footer/> 
    </CartProvider>
  )
}

export default AllContact
  