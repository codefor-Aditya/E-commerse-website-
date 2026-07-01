import React from 'react'
import "./BreadCrums.css";
import arrow_icon from "../../assets/arrow_icon.png"
import Product from '../../Pages/Product';
const Breadcrums = (props) => {
const {product} = props;
console.log("Product Data:", product);

  return (
    <div className='breadcrums'>
        Home <img src={arrow_icon} alt="" height='10px' /> 
        Shop <img src={arrow_icon} alt="" height="10px" />
         {product.category} <img src={arrow_icon} alt="" height="10px" /> 
         {product.name} <img src={arrow_icon} alt="" height="10px"/>
    </div>
  )
}

export default Breadcrums