/**
 * 1.to get sth from local storage, you will get it as a string
 * 2. convert this to js obj/arr 
 */
const getFromLocalStorage = () => {
    const cartString = localStorage.getItem('cart');
    if(cartString){
        const storedCart = JSON.parse(cartString);
        return storedCart;
    }
    return [];
}
const saveCartToLocalStorage = cart => {
    const cartStringified = JSON.stringify(cart);
    localStorage.setItem('cart', cartStringified);
}
const addItemToCartLocalStorage = bottle => {
    const cart = getFromLocalStorage();
    // Check if bottle already exists; if so, don't add duplicate
    const exists = cart.some(item => item.id === bottle.id);
    if (!exists) {
        const newCart = [...cart, bottle];
        saveCartToLocalStorage(newCart);
    }
}
const removeItemFromCart = id => {
    const storedCart = getFromLocalStorage();
    const remainingCart = storedCart.filter(storedId => storedId.id !== id);
    saveCartToLocalStorage(remainingCart);
}
const removeFromLocalStorage = id => {
    const cart = getFromLocalStorage();
    const updatedCart = cart.filter(item => item.id !== id);
    saveCartToLocalStorage(updatedCart);
}
export { getFromLocalStorage as getStoreCart, 
     addItemToCartLocalStorage as addToStoredCart,
    removeFromLocalStorage as removeFromCart, removeItemFromCart
    };