import React, { useState, useEffect } from 'react';
import Bottle from './Bottle/Bottle';
import Cart from './Cart/Cart.jsx';
import { addToStoredCart, getStoreCart, removeItemFromCart } from '../utilities/localstorage.js'
const Bottles = () => {
    const [cart, setCart] = useState(() => getStoreCart());
    const [bottles, setBottles] = useState([]);

    useEffect(() => {
        let mounted = true;

        fetch('/bottles.json')
            .then((res) => res.json())
            .then((data) => {
                if (mounted) setBottles(data);
            })
            .catch((e) => console.error('Failed to fetch bottles.json', e));

        return () => {
            mounted = false;
        };
    }, []);

    const handleAddToCart = (bottle) => {
        console.log('bottle will be added to cart:', bottle);
        setCart((prev) => [...prev, bottle]);

        // save bottle id to local storage 
        addToStoredCart(bottle.id);
    };

       const handleRemoveFromCart = id => {
        console.log("remove item from the cart:" , id);
        const remainingCart = cart.filter(bottle => bottle.id !== id);
        setCart(remainingCart)
        removeFromCart(id);
       }

    return (
        <div className='bottles-grid'>
            <h3>Bottles: {bottles.length}</h3>
            <p>Added to cart: {cart.length}</p>
             <Cart cart={cart} handleRemoveFromCart={handleRemoveFromCart}></Cart>
            {bottles.map((bottle) => (
                <Bottle
                    key={bottle.id}
                    handleAddedToCart={() => handleAddToCart(bottle)}
                    bottle={bottle}
                />
            ))}
        </div>
    );
};

export default Bottles;