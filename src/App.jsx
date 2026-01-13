import React, {useReducer, useContext} from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './style.css';
import { Home } from './pages/Home';
import { Cart } from './pages/Cart';
import { Favorites } from './pages/Favorites';
import { Products } from './pages/Products';
import { Product } from './pages/Product';
import { Header } from './components/Header';
import { cartReducer, initialState } from './store/Cart/reducer';
import { CartContext } from './store/Cart/context';
import { themeReducer, initialState as themeInitialState } from './store/Theme/reducer';
import { ThemeContext } from './store/Theme/context';
import { favoriteReducer, initialState as favoriteInitialState } from './store/Favorites/reducer';
import { FavoriteContext } from './store/Favorites/context';


const router = createBrowserRouter([
  {
    path: '/',
    element: (
      <>
        <Header />
        <Home />
      </>
    ),
  },
  {
    path: '/products',
    element: (
      <>
        <Header />
        <Products />
      </>
    ),
  },
  {
    path: '/product/:id',
    element: (
      <>
        <Header />
        <Product />
      </>
    ),
  },
  {
    path: '/cart',
    element: (
      <>
        <Header />
        <Cart />
      </>
    ),
  },
  {
    path: '/favorites',
    element: (
      <>
        <Header />
        <Favorites />
      </>
    ),
  },
]);

export default function App() {
  // initializam reducer-ul pentru shopping cart
  const [cartState, cartDispatch] = useReducer(cartReducer, initialState);
  // initializam reducer-ul pentru tema aplicatiei
  const [themeState, themeDispatch] = useReducer(themeReducer, themeInitialState);
  // initializam reducer-ul pentru favorite
  const [favoriteState, favoriteDispatch] = useReducer(favoriteReducer, favoriteInitialState);

  // console.log(cartState, cartDispatch);
  // Cream valoarea pe care o vom pasa catre CartContext a.i sa o facem disponibila catre intreaga aplicatie(valoarea o sa fie un obiect cu state-ul si functia dispatch care va modifica state-ul)
  const cartContextValue={
    cartState, // in loc de cartState:cartState
    cartDispatch
  }

  // Cream valoarea pe care o pasam catre themeContext a.i sa facem disponibil in intreaga aplicatie atat state-ul pt tema cat si functia care poate modifica state-ul
  const themeContextValue = {
    themeState,
    themeDispatch
  }

  // Cream valoarea pe care o vom pasa catre FavoriteContext a.i sa o facem disponibila catre intreaga aplicatie(valoarea o sa fie un obiect cu state-ul si functia dispatch care va modifica state-ul)
  const favoriteContextValue ={
    favoriteState,
    favoriteDispatch
  }
  return (
    // Facem disponibile catre intreaga aplicatie, state-urile globale
    <CartContext.Provider value={cartContextValue}>
      <FavoriteContext.Provider value={favoriteContextValue}>
      <ThemeContext.Provider value={themeContextValue}>
    <div className="App primary">
      <RouterProvider router={router} />
    </div>
    </ThemeContext.Provider>
    </FavoriteContext.Provider>
    </CartContext.Provider>
  );
}
