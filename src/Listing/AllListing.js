import React from 'react'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import PageList from './PageList'
import ListPage from './ListPage'
import { CartProvider } from 'react-use-cart'

function AllListing() {
  return (
    <CartProvider>
      <Navbar/>
      <PageList/>
      <ListPage/>
      <Footer/>
    </CartProvider>
  )
}

export default AllListing
  