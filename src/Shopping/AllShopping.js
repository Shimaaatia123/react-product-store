import React, { useContext , useState } from 'react'
import Navbar from '../Components/Navbar'
import { Apivalue } from '../Data/AllData';
import { CartProvider, useCart } from 'react-use-cart';
import { Link, useParams } from 'react-router';
import Footer from '../Components/Footer';

function Page() {
const {addItem} = useCart();
const {id} = useParams();
const data = useContext(Apivalue);
const[search,setSearch] = useState ("");
const getValue = (event)=> {
       setSearch(event.target.value);  
    }
return(
    <div>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
    <h4 className='text-center mb-3 ' style={{color: "#534796"}}>Enter To Search</h4>
    <input onChange={getValue} type='text' id="apple" style={{ width : "70%"}} className='form-control m-auto shadow-lg btn-outline-info ' placeholder="Search Here"/> 
    <div className="listing-page">
    <div className="container">
    <div className="row">

      {data.map( (item)=> 
            
            
        <div className="col-lg-4 col-md-6 align-self-center mb-30 listing-items col-md-6 adv ">
        <div className="listing-item bg-light rounded-pill text-center p-5 shadow-lg my-2 mr-2">
                                  <div className="left-image">
                                  <a href="#">
                                      <img
                                        src={item.images[0]} style={{height : "350px"}}
                                        alt=""
                                      />
                                  </a>
                                  <div className="hover-content">
                                      <div className="main-white-button">
                                        <a href="contact.html">
                                          <i className="fa fa-eye text-info"  /><span style={{color : "#23833b" , fontSize : "20px"}}>Contact
                                          Now</span>
                                        </a>
                                      </div>
                                  </div>
                                  </div>
                                  <div className="right-content align-self-center">
                                    <a href="#">
                                      <h4>{item.title}</h4>
                                    </a>
                                    <h6 style={{color: "#964747"}}>by: Real ESTATE Agent</h6>
                                    <span className="price">
                                      
                                      <h4 style={{color : "#72b6dd"}}>{item.price}$</h4> / month included tax<br />
                                    </span>
                                    <span className="details" style={{color : "#55d87c"}}>
                                      Details: <em>860 sq ft</em>
                                    </span>
                                    <br />  
                                    <h3 style={{color : "#b42083"}}>{item.category}</h3>
                                     <span style={{color : "#863bc4"}}>rating: {item.rating}</span>
                                    <br/>
                                     <span style={{color : "#c43b8b"}}>stock: {item.stock}           
                                     </span>                                 
                                    <h2 style={{ color : "#ecb562" }}>ID:{item.id}</h2>
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger p-2 m-2 shadow-lg rounded-pill'>Details</Link>
                                    <button className="btn btn-success p-2 m-2 rounded-pill shadow-lg " onClick={ ()=> addItem(item)}> ** Add to cart ** </button>
 
                                  </div>
        </div>
        </div>
          
      )}
    </div>
    </div>
    </div>
    </div>
      )
}

function AllShopping() {
    
  return (
    <CartProvider>
      <Navbar/>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <Page/>
      <br></br>
      <br></br>
      <br></br>
      <br></br>
      <Footer/>
    </CartProvider>
  )
}

export default AllShopping
 