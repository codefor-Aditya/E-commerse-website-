import React, { useContext } from 'react'
import "./ProductDisplay.css"
import Product from '../../Pages/Product'
import star_icon from '../../assets/star_icon.png'
import star_dull_icon from '../../assets/star_dull_icon.png'
import { Shopcontext } from '../../Context/ShopContext'
const ProductDisplay = (props) => {
  console.log("ProductDisplay Props:", props);
  const {addToCart} = useContext(Shopcontext);

  const{product} = props;
  if(!product){
    return <h1>Product not found</h1>
  }
  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
<div className="productdisplay-img-list">
    <img src={product.image} alt="" height="200px"/>
    <img src={product.image} alt="" height="200px"/>
    <img src={product.image} alt="" height="200px"/>
    <img src={product.image} alt="" height="200px"/>
</div>
<div className="productdisplay-img">
  <img className='productdisplay-main-img' src={product.image} 
  alt=""  height="400px"/>
</div>
        </div>
        <div className="productdisplay-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-star">
  <img src={star_icon} alt="" height="20px"/>
   <img src={star_icon} alt="" height="20px"/>
    <img src={star_icon} alt="" height="20px"/>
     <img src={star_icon} alt="" height="20px"/>
     <img src={star_dull_icon} alt=""  height="20px"/>
    <p>{130}</p>
</div>
<div className="productdisplay-right-prices">
  <div className="productdisplay-right-price-old">
    ${product.old_price}
  </div>
  <div className="productdisplay-right-price-new">
    ${product.new_price}
  </div>
  </div>
  <div className="productdisplay-right-description">
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere aperiam officia, ab nesciunt dolorem modi quis a beatae obcaecati labore nobis rem. Excepturi dolor provident minima eveniet commodi porro perferendis!
    Alias atque dolore, velit temporibus provident expedita! Dolores porro deleniti repudiandae dignissimos aliquam? Qui perferendis voluptatibus assumenda facilis? Enim accusantium tenetur ut eaque. Eveniet aliquid itaque adipisci inventore consectetur perspiciatis?
    Ea nemo deleniti reiciendis consectetur rem nesciunt iste nobis voluptates consequuntur possimus accusantium, neque non animi enim accusamus dolore earum repudiandae eos, delectus fugiat libero distinctio at saepe tempore. Aspernatur?
  </div>
  <div className="productdisplay-right-sizes">
    <h1>Select Size</h1>
    <div className="productdisplay-right-sizes">
      <div>S</div>
      <div>M</div>
      <div>L</div>
      <div>XL</div>
      <div>XXL</div>
    </div>
  </div>
  <button onClick={()=>{addToCart(product.id)}}>ADD TO CART</button>
  <div className="productdisplay-right-category">
    <span>Category:<span>Women, T-Shirt ,Crop Top </span></span>
<div className="productdisplay-right-category">
      <span>Tags:<span>Modern, Latest ,Trend-Short </span></span>
</div>
  </div>
</div>
</div>
    
  )
}

export default ProductDisplay