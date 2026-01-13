// Reducer-ul are nevoie de un state initial - pentru shopping cart state-ul initial va fi un obiect cu cheia products ce contine un array gol
export const initialState={
    products:[]
}

// Un reducer trebuie sa primeasca ca parametrii state-ul si rezultatul apelului unei actiuni (vezi actiunile definite in actions.js)
export function cartReducer(state, action){
    // folosind switch o sa evaluam tipurile actiunii ca sa stim cum modificam state-ul
    switch(action.type){
        case "ADD_TO_CART": {
            let newState;
            let updatedProducts;
            // Verificam daca produsul pe care user-ul il adauga in shopping cart exista deja in store
            const foundProduct = state.products.find((product) => {
                return product.id === action.payload.id;
            });
            // Daca am gasit produsul - ii marim cantitatea cu 1
            if (foundProduct) {
                // Trebuie sa ii modificam cantitatea, dar fara sa modificam state-ul initial - folosim metoda map pe state
                updatedProducts = state.products.map((product) => {
                    // Daca produsul este cel cautat, atunci returnam un nou produs care contine campurile originale, dar cu cantitatea modificata
                    if(foundProduct.id === product.id) {
                        return {
                            // luam continutul din state-ul anterior
                            ...product,
                            // Dar modificam cantitatea cu +1
                            quantity: product.quantity+1
                        }
                    } else {
                        // Daca produsul nu a fost gasit nu avem nimic de modificat, deci il returnam
                        return product;
                    }
                })
            } else {
                // Daca produsul nu exista in shopping cart - il adaugam la finalul state-ului curent, dar fara a modifica direct state !!!!)
                updatedProducts = [
                    // Folosind spread operator mostenim ce este in state-ul curent
                    ...state.products,
                    {
                        ...action.payload,
                        // fiind prima data cand produsul se adauga pe shopping cart ii punem quantity:1
                        quantity: 1
                    }
                ]
            }

            // Creeam noul state ce contine produsele actualizate
            newState = {
                products: updatedProducts
            };
            // Returnam noul state
            return newState;
        }
        case "REMOVE_FROM_CART": {
            // Pentru a sterge un produs din shopping cart, filtram produsele din state excluzandu-l pe cel care are id-ul din payload
            const filteredProducts = state.products.filter((product) => {
                return product.id !== action.payload
            });
            // Noul state va contine produsele filtrate
            const newState = {
                products : filteredProducts
            };
            // Returnam noul state
            return newState;

        }
        // Nu uitam ca trebuie sa avem si cazul default pe switch si sa returnam state-ul anterior nemodificat!
        default:
            return state;
    }
}