import React from 'react';
import { Link } from 'react-router-dom';
import { CartContext } from '../store/Cart/context';
import { useContext } from 'react';
import { FavoriteContext } from '../store/Favorites/context';

export function Header() {
  const {cartState} = useContext(CartContext);
  const cartCount = cartState.products.length;

  const {favoriteState} = useContext(FavoriteContext);
  const favoriteCount = favoriteState.products.length;
  return (
    <header>
      <div className="d-flex justify-content-between mx-4">
        <Link to="/">Acasă</Link>
        <div>
          <Link to="/products" className="p-3">
            Produse
          </Link>
          <Link to="/cart" className="p-3">Coș({cartCount})</Link>
          <Link to="/favorites" className="p-3">Favorite({favoriteCount})</Link>
        </div>
      </div>
    </header>
  );
}
