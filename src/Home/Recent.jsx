 import React from 'react'
 import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
function Recent() {
  return (
    <div>
    <div className="recent-listing">
  <div className="container">
    <div className="row">
      <div className="col-lg-12">
        <div className="section-heading">
          <h2>Recent Listing</h2>
          <h6>Check Them Out</h6>
        </div>
      </div>
      <div className="col-lg-12">
        <OwlCarousel className=" owl-listing" items="1" loop nav autoplay>
          <div className="item">
            <div className="row">
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-01.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>1. First Apartment Unit</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(18) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $450 - $950 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>2760 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 4
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 4
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-02.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>2. Another House of Gaming</h4>
                    </a>
                    <h6>by: Top Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(24) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $1,400 - $3,500 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>3650 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 4
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 3
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-03.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>3. Secret Place Hidden House</h4>
                    </a>
                    <h6>by: Best Property</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(36) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $1,500 - $3,600 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>5500 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 4
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 3
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="row">
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-04.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>4. Sunshine Fourth Apartment</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(24) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $3,600 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>3660 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 5
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 3
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-05.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>5. Best House Of the Town</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(32) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $5,600 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>1750 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 6
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 3
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-06.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>6. Amazing Pool Party Villa</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(40) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $3,850 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>3660 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 4
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 3
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="item">
            <div className="row">
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-05.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>7. Sunny Apartment</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(24) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $5,450 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>1640 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 8
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 5
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-02.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>8. Third House of Gaming</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(15) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $5,520 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>1660 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 5
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 4
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-12">
                <div className="listing-item">
                  <div className="left-image">
                    <a href="#">
                      <img src="assets/images/listing-06.jpg" alt="" />
                    </a>
                  </div>
                  <div className="right-content align-self-center">
                    <a href="#">
                      <h4>9. Relaxing BBQ Party Villa</h4>
                    </a>
                    <h6>by: Sale Agent</h6>
                    <ul className="rate">
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>
                        <i className="fa fa-star-o" />
                      </li>
                      <li>(20) Reviews</li>
                    </ul>
                    <span className="price">
                      <div className="icon">
                        <img src="assets/images/listing-icon-01.png" alt="" />
                      </div>{" "}
                      $4,760 / month with taxes
                    </span>
                    <span className="details">
                      Details: <em>2880 sq ft</em>
                    </span>
                    <ul className="info">
                      <li>
                        <img src="assets/images/listing-icon-02.png" alt="" /> 6
                        Bedrooms
                      </li>
                      <li>
                        <img src="assets/images/listing-icon-03.png" alt="" /> 4
                        Bathrooms
                      </li>
                    </ul>
                    <div className="main-white-button">
                      <a href="contact.html">
                        <i className="fa fa-eye" /> Contact Now
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </OwlCarousel>
      </div>
    </div>
  </div>
    </div>

    </div>
  )
}

export default Recent
   