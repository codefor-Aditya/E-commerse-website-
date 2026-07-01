import React,{ useContext }  from 'react'
import { Shopcontext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import BreadCrums from '../Components/BreadCrums/BreadCrums'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
import Description from '../Components/Description/Description'
import RelatedProduct from '../Components/RelatedProducts/RelatedProduct'

const Product = (props) => {
  const {all_product} = useContext(Shopcontext)
  const { productId } = useParams();
  const product = all_product.find(
    (e) => e.id === Number(productId)
);
 if (!product) {
    return <h1>Product Not Found</h1>;
  }

  return (
    <div>
      <BreadCrums product={product}/>
      <ProductDisplay product={product}/>
      <Description/>
      <RelatedProduct/>
    </div>
  )
}
 
export default Product