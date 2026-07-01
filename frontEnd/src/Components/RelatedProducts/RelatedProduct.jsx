import React from 'react'
import "./RelatedProducts.css"
import data_product from '../../assets/data'
import Item from '../Item/Item'
const RelatedProduct = () => {
  return (
    <div className='relatedproduct'>
        <h1>Related Products</h1>
        <hr />
        <div className="relatedproduct-item">
            {data_product.map((item,i)=>{
             return <Item key={i} 
             id={item.id} 
             name={item.name}
             image={item.image} 
             new_price={item.new_price} 
             old_price={item.old_}/>            
   })}
        </div>
    </div>
  )
}

export default RelatedProduct