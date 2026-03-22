import { createContext, useState } from 'react'

export const CartContext = createContext(null);

export default function CartProvider({children}) {
    const [cartItems, setCartItems] = useState([]);

    function addToCart(productId) {
        const existingItem = cartItems.find(item => item.id === productId);
        if (existingItem) {
            const updatedCartItems = cartItems.map((item) => 
                item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
            );
            setCartItems(updatedCartItems);
        } else {
            setCartItems([...cartItems, {id: productId, quantity: 1}]);
        }  
    }

    function decreaseQuantity(productId) {
        const existingItem = cartItems.find(item => item.id === productId);
        if (existingItem) {
            if (existingItem.quantity <= 1) {
                removeFromCart(productId);
            } else {
                setCartItems(cartItems.map((item) => 
                    item.id === productId ? { ...item, quantity: item.quantity - 1 } : item
                ));
            }
        }
    }

    function removeFromCart(productId) {
        setCartItems(cartItems.filter(item => item.id !== productId));
    }

    return ( 
        <CartContext.Provider value={{ cartItems, addToCart, decreaseQuantity, removeFromCart }}>
            {children}
        </CartContext.Provider>
    )
}