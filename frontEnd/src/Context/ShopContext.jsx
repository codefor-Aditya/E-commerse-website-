import React, {createContext, useState} from "react";
import all_product from "../assets/all_product"

export const Shopcontext = createContext(null);
 const getDefaultCart= () => {
        let cart = {};
        for (let index = 0; index < all_product.length+1; index++) {
           cart[index] = 0
        }
        return cart;
    }

const ShopContextProvider = (props) => {
        const [cartItem, setCartItem] = useState(getDefaultCart())
   

const addToCart = (itemId) => {
    setCartItem((prev)=>({
        ...prev,
        [itemId]: prev[itemId] +1
    }));
        console.log(cartItem);
};
const removeFromCart = (itemId) => {
    setCartItem((prev)=>({...prev,[itemId]:prev[itemId]-1})
  )
}

const getTotalcartAmount = () => {
    let totalAmount = 0
    for(const item in cartItem)
    {
        if(cartItem[item]>0){
            let itemInfo = all_product.find((product) => product.id === Number(item))
            totalAmount +=  itemInfo.new_price* cartItem
            [item];
        }
       
    }
     return totalAmount;
}

const getTotalCartItems = () => {
    let totalItems = 0
    for(const item in cartItem)
    {
        if(cartItem[item]>0){
          totalItems += cartItem[item];
        }
       
    }
     return totalItems;
}


 const contextValue={ getTotalCartItems,getTotalcartAmount, all_product,
    cartItem,
    addToCart,
    removeFromCart};
    return(
        <Shopcontext.Provider value={contextValue}>
{props.children}
        </Shopcontext.Provider>
    )
}
export default ShopContextProvider;