import { createContext, useState } from "react";

export const CartContext = createContext();


export default function CartProvider({ children }) {



    const [cart, setCart] = useState({})

    function addToCart(product) {
        setCart(prev => ({
            ...prev,
            [product.id]: {
                product: product,
                quantity: (prev[product.id]?.quantity || 0) + 1
            }
        }));
    }

    function removeFromCart(id) {
        setCart(prev => {
            const newCart = { ...prev };
            if (newCart[id]?.quantity > 1) {
                newCart[id].quantity -= 1;
            } else {
                delete newCart[id]; // remove from cart if quantity is 0
            }
            return newCart;
        });
    }


    function deleteFromCart(id) {
        setCart(prev => {
            const updatedCart = { ...prev }; // copy the previous cart
            delete updatedCart[id]; // remove the product completely
            return updatedCart; // return the new cart without that product
        });
    }




    return (
        <CartContext.Provider value={{ cart, deleteFromCart, addToCart, removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}




  