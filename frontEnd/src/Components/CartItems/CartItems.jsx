import React, { useContext } from 'react'
import "./CartItems.css"
import { Shopcontext } from '../../Context/ShopContext'
import remove_icon from '../../assets/remove.webp'

const CartItems = () => {
    const {getTotalcartAmount, all_product, cartItem,removeFromCart} = useContext
    (Shopcontext);
  return (
    <div className='cartitems'>
        <div className="cartitems-format-main">
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
        </div>
        <hr />
        {all_product.map((e)=>{
         if(cartItem[e.id]>0)
            {
                return <div>
                    <div>
            <div className="cartitems-format cartitems-format-main">
                <img src={e.image} alt="" 
                 className='carticon-product-icon'
                />
               <p>{e.name}</p>
               <p>{e.new_price}</p>
               <button className='cartitems-quantity'>
                {cartItem[e.id]}
               </button>
                <p>{e.new_price*cartItem[e.id]}</p>
                <img src={remove_icon} alt="" 
                onClick={() => removeFromCart(e.id)}
                height= "20px" />
            </div>
            <hr />
        </div>
                </div>
            }   
            return null;
        })}
        <div className='cartitems-down'>
            <div className="cartitems-total">
                <h1>cart Totals</h1>
       <div>
        <div className="cartitems-total-item">
            <p>Subtotal</p>
            <p>${getTotalcartAmount()}</p>
        </div>
        <hr />
       </div>
         <div className="cartitems-total-item">
            <p>Shipping Fee</p>
            <p>Free</p>
        </div>
            <hr/>
            <div className="cartitems-total-item">
            <p>Total</p>
            <p>${getTotalcartAmount() }</p>
            <button>PROCEED TO  CHECKOUT</button>
    </div>
        </div>
             
    <div className="cartitems-promocode">
        <p>If you have a promocode, Enter it here</p>
        <div className="cartitems-promobox">
            <input type="text" placeholder='promo code' />
             <button>Submit</button>
        </div>
   </div>
    </div>
      </div>
  )
}

export default CartItems