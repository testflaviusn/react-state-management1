import React, { useContext } from "react";
import { FavoriteContext } from "../store/Favorites/context";
import Button from "react-bootstrap/esm/Button";
import { removeFromFavorite } from "../store/Favorites/actions";
export function Favorites() {
  // Extragem state-ul curent pentru favorite, dar si functia dispatch din contextul de favorite
  const { favoriteState, favoriteDispatch } = useContext(FavoriteContext);
  function handleRemoveFromFavorite(productId) {
    // Apelam actiunea de a scoate din favorite
    const actionResult = removeFromFavorite(productId);
    // Trimitem rezultatul actiunii catre reducer - prin functia de dispatch
    favoriteDispatch(actionResult);
  }
  return (
    <div className="mx-2">
      {/* Afisam conditional state-ul cart-ului pe ecran */}
      {favoriteState.products.length === 0 ? (
        <p>Momentan, nu ai niciun produs favorit.</p>
      ) : (
        favoriteState.products.map((product) => {
          return (
            <div key={product.id} className="m-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <img src={product.image} alt={product.name} width="200px" />
                <strong>{product.name}</strong>
                <p>
                  {product.price}$
                </p>
              </div>
              <Button
                variant="danger"
                onClick={() => {
                  handleRemoveFromFavorite(product.id);
                }}
              >
                Remove
              </Button>
            </div>
          );
        })
      )}
    </div>
  );
}
