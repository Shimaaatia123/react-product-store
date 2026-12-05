import React from 'react'
import { useContext, useState } from 'react'
import { Apivalue } from '../Data/AllData'
import Navbar from '../Components/Navbar';
import Footer from '../Components/Footer';
import { getValue } from '@testing-library/user-event/dist/utils';
import { Link } from 'react-router';
import { CartProvider } from 'react-use-cart';
function AllProducts() {
    const[search,setSearch] = useState ("");
    const data = useContext(Apivalue);
    const getValue = (event)=> {
       setSearch(event.target.value);  
    }
   

  return (
    <CartProvider>
      <Navbar/>
      <br/>
      <br/>
      <br/>
      <br/>
      <br/>
      <h4 className='text-center mb-2'>Enter To Search</h4>
      <input onChange={getValue} type='text' id="apple" style={{ width : "70%"}} className='form-control m-auto shadow-lg btn-outline-info' placeholder="Search Here"/>
      <div className="listing-page">
      <div className="container">
      <div className="row">

      {data.map( (item)=> {
           return search==""? (
            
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
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger mt-2 shadow-lg rounded-pill'>Details</Link>
                                   
                                  </div>
           </div>
           </div>
          
           ):item.title.toUpperCase().includes(search.toUpperCase())?( 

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
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger mt-2 shadow-lg rounded-pill'>Details</Link>
                                   
                                  </div>
           </div>
           </div>
          
           ):item.id == search ?(
          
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
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger mt-2 shadow-lg rounded-pill'>Details</Link>
                                   
                                  </div>
           </div>
           </div>
          
           ):item.category.indexOf(search.toUpperCase()) == 0 ?(
               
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
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger mt-2 shadow-lg rounded-pill'>Details</Link>
                                   
                                  </div>
            </div>
            </div>
               
           ):item.price.toString().indexOf(search) ==0 ?(
               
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
                                    <Link to={`/singleproduct/${item.id}`} className='btn btn-danger mt-2 shadow-lg rounded-pill'>Details</Link>
                                   
                                  </div>
            </div>
            </div>

           ):null
      })}

    </div>
    </div>
    </div>
      <Footer/>
    </CartProvider>
  )
}

export default AllProducts
    