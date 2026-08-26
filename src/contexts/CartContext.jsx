import { createContext, useContext, useState } from "react";

const CartContext=createContext();

export function CartProvider({children}){

    const [cart,setCart]=useState([]);

    const addToCart=(product)=>{
        setCart((prevCart)=>{
            const exitingProduct=prevCart.find((item)=>item.id==product.id);

            if(exitingProduct){
            return prevCart.map((item)=>
                item.id==product.id 
                ? {
                    ...item,quantity:item.quantity+1
                  }
                :item
            );}

            return [
                ...prevCart,
                {
                    ...product,
                    quantity:1,
                }
            ]
        })
    }


    const increment=(id)=>{
        setCart((prevcart)=>
            prevcart.map((item)=>
                item.id==id ? {...item,quantity:item.quantity+1}:item));
    }

    const decrement=(id)=>{
        setCart((prevcart)=>
            prevcart.map((item)=>
                item.id==id ? {...item,quantity:item.quantity-1}:item).filter((item)=>item.quantity>0));
    }

    const removecart=(id)=>{
        setCart((prevcart)=>prevcart.filter((item)=>item.id !==id))
    }

    return <CartContext.Provider value={{cart,setCart,addToCart,increment,decrement,removecart}}>
        {children}
    </CartContext.Provider>
}

export function useCart(){
    return useContext(CartContext);
}