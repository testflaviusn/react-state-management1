export const initialState={
    products:[]
}

export function favoriteReducer(state, action){
    // folosind switch o sa evaluam tipurile actiunii ca sa stim cum modificam state-ul
    switch(action.type){
        case "ADD_TO_FAVORITE": {
            let newState;
            let updatedFavoriteProducts;
            // Verificam daca produsul pe care user-ul il adauga la favorite exita deja
            const foundProduct = state.products.find((product) => {
                return product.id === action.payload.id;
            });
            
            if (foundProduct) {
                // Daca produsul exista returnam starea
                return state;
            } else {
                // Daca produsul nu exista in favorite - il adaugam la finalul state-ului curent, dar fara a modifica direct state !!!!)
                updatedFavoriteProducts = [
                    // Folosind spread operator mostenim ce este in state-ul curent
                    ...state.products,
                    {
                        ...action.payload,
                    }
                ]
            }

            // Creeam noul state ce contine produsele actualizate
            newState = {
                products: updatedFavoriteProducts
            };
            // Returnam noul state
            return newState;
        }
        case "REMOVE_FROM_FAVORITE": {
            // Pentru a sterge un produs din favorite, filtram produsele din state excluzandu-l pe cel care are id-ul din payload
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