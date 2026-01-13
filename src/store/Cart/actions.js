// Adaugam actiunile necesare pentru a interactiona cu shopping cart-ul 
// 1. Definim actiunea de adaugare in cart care poate primi ca parametru produsul adaugat
export function addToCart(product){
    return {
        type: 'ADD_TO_CART',
        payload: product
    }
}

// 2. Definim actiunea de stergere din shopping cart, actiune ce va primi ca parametru id-ul produsului
export function removeFromCart(productId){
    return {
        type: 'REMOVE_FROM_CART',
        payload: productId
    }
}