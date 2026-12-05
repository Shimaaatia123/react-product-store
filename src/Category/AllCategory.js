import React from 'react'
import Navbar from '../Components/Navbar'
import Page from './Page'
import Categories from './Categories'
import Footer from '../Components/Footer'
import { CartProvider } from 'react-use-cart'

function AllCategory() {
  return (
    <CartProvider>
      <Navbar/>
      <Page/>
      <Categories/>
      <Footer/>
    </CartProvider>
  )
}

export default AllCategory
  