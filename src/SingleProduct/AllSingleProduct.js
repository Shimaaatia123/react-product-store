import React from 'react'
import Navbar from '../Components/Navbar'
import { Link, useParams } from 'react-router'
import { useEffect, useState } from 'react'
import axios from 'axios';
import Footer from '../Components/Footer';
import { CartProvider } from 'react-use-cart';

function AllSingleproduct() {
    const {id} = useParams();
    const[full,setfull] = useState([]);
    const[search,setSearch] = useState ("");
     useEffect (()=>{
   
           axios.get("/assets/js/Api.json")
           .then( (item)=>{
             setfull(item.data.products);
           })
   
       } ,[])
    
  return (
    <CartProvider>
      <Navbar/>
      <br/>
      <br/>
      <br/>
      <br/>
      <div className='container'>

      {full.map((item)=>{
        return item.id == id ?(
          <div className='row'>            
           <div className='col-md-6 mt-3'>
            <img src={item.images[0]} className='w-75 text-center p-3 rounded-pill text-light shadow-lg mt-5 mr-5'></img>

           </div>
             <div className='col-md-6 text-center rounded-pill p-5 shadow-lg mt-5' > 
              <h2 style={{ color : "#23833b"}} className='mb-2 mt-3 '>Name:: {item.title}</h2>                        
              <h3 style={{ color : "#b94e90"}} className='mb-2'>brand:: {item.brand}</h3>
              <h5 style={{ color : "#4da0a3"}} className='mb-2'>Category:: {item.category}</h5> 
              <h4 style={{ color : "#1d898f"}} className='mb-2'>Discount:: {item.discountPercentage}</h4>
              <h4 style={{ color : "#41bdee"}} className='mb-2'>Rating:: {item.rating} of 5</h4>
              <h5 style={{ color : "#6887ee"}} className='mb-2'>Stock:: {item.stock}</h5>
              <h3 style={{ color : "#d89838"}} className='mb-2'>Price:: {item.price}</h3>
              <h3 style={{ color : "#ecb562"}} className='mb-2'>ID:: {item.id}</h3>
              <Link to="/Products" className='btn btn-info shadow-lg p-3 rounded-pill text-light'>Back</Link>
             </div>

          </div>

        ):null
      })}

      </div>

      <Footer/>
    </CartProvider>
  )
}

export default AllSingleproduct
  