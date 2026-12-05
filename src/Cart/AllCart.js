  import React from 'react'
import Navbar from '../Components/Navbar'
import { CartProvider ,useCart } from 'react-use-cart'
  

function Cart() {
  const { isEmpty,totalUniqueItems,items,updateItemQuantity,removeItem, cartTotal} = useCart();

  if (isEmpty) return <h3 className='text-center mt-5' style={{color : "#4f40a5"}}>Your cart is empty</h3>;

  return (
    <div>   
   <main className="page">
   <section className="shopping-cart dark">
    <div className="container">
      <div className="block-heading">
        <h2>Shopping Cart({totalUniqueItems})</h2>       
      </div>
      <div className="content">
        <div className="row">

          <div className="col-md-12 col-lg-8">
            <div className="items">

              {items.map((item)=> {
               return (
              <div className="product">
                <div className="row">
                  <div className="col-md-3">
                    <img
                      className="img-fluid mx-auto d-block image"
                      src={item.images[0]}
                    />
                  </div>
                  <div className="col-md-8">
                    <div className="info">
                      <div className="row">
                        <div className="col-md-5 product-name">
                          <div className="product-name">
                            <a href="#">{item.title}</a>
                            <div className="product-info">
                              <div>
                                Brand : <span className="value h6" style={{color : "#c74545"}}>{item.brand}</span>
                              </div>
                              <div>
                                Price : <span className="value h6" style={{color : "#9745c7"}}>{item.price}</span>
                              </div>
                              <div>
                                ID : <span className="value h6" style={{color : "#9745c7"}}>{item.id}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="col-md-4 quantity">                         
                          <label htmlFor="quantity" style={{color : "#5f1437"}}>Quantity:</label>
                           <br></br>
                          <span className='h6' style={{color : "#a72e66"}} >{item.quantity}</span>
                          <br></br>
                          <button className='btn btn-warning' onClick={()=>updateItemQuantity(item.id,item.quantity-1)}>-</button>
                          <button className='btn btn-success mx-2' onClick={()=>updateItemQuantity(item.id,item.quantity+1)}>+</button>
                          <button className='btn btn-danger' onClick={()=>removeItem(item.id)}>&times;</button>
                        </div>
                        <div className="col-md-3 price">
                          <span>${Math.ceil(item.price*item.quantity)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
               )
              })}
              

            </div>
          </div>

          <div className="col-md-12 col-lg-4">
            <div className="summary">
              <h3>Summary</h3>
              <div className="summary-item">
                <span className="text text-info">Subtotal</span>
                <span className="price text-success">${Math.ceil(cartTotal)}</span>
              </div>
              <div className="summary-item">
                <span className="text text-info">Discount</span>
                <span className="price text-info">$0</span>
              </div>
              <div className="summary-item">
                <span className="text text-info">Shipping</span>
                <span className="price text-success">$25</span>
              </div>
              <div className="summary-item">
                <span className="text">Total</span>
                <span className="price">${Math.ceil(cartTotal+25)}</span>
              </div>
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
              >
                Checkout
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  </section>
</main>

    </div>
  );
}

  function AllCart() {
    return (
      <CartProvider>
        <Navbar/>
        <br/>
        <br/>
        <br/>
        <br/>
      <Cart/>
      </CartProvider>
    )
  }
  
  export default AllCart
  