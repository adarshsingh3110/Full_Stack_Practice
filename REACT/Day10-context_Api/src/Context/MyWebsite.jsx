import { Children, createContext, useState } from "react";

export let MyShop = createContext();

export const MyshopContextProvider = ({children}) =>{
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [cartItems, setCartItems] = useState([]);
    return <MyShop.Provider value = {{isCartOpen,setIsCartOpen, cartItems, setCartItems}}>{children}</MyShop.Provider>
}