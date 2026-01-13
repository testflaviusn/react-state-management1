import React, { useContext } from "react";
import { CartContext } from "../store/Cart/context";
import Button from "react-bootstrap/esm/Button";
import { removeFromCart } from "../store/Cart/actions";
export function Cart() {
  // Extragem state-ul curent pentru shopping cart, dar si functia dispatch din contextul de cart
  const { cartState, cartDispatch } = useContext(CartContext);
  function handleRemoveFromCart(productId) {
    // Apelam actiunea de a scoate din cos
    const actionResult = removeFromCart(productId);
    // Trimitem rezultatul actiunii catre reducer - prin functia de dispatch
    cartDispatch(actionResult);
  }
  return (
    <div className="mx-2">
      {/* Afisam conditional state-ul cart-ului pe ecran */}
      {cartState.products.length === 0 ? (
        <p>Momentan, nu ai niciun produs in cos.</p>
      ) : (
        cartState.products.map((product) => {
          const totalPrice = product.price * product.quantity;
          return (
            <div key={product.id} className="m-3">
              <div className="d-flex justify-content-between align-items-center mb-3">
                <img src={product.image} alt={product.name} width="200px" />
                <strong>{product.name}</strong>
                <p>
                  {product.quantity} X {product.price}$ = {totalPrice}$
                </p>
              </div>
              <Button
                variant="danger"
                onClick={() => {
                  handleRemoveFromCart(product.id);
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
