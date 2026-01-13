import React, { useEffect, useState, useContext } from "react";
import Button from "react-bootstrap/Button";
import { useParams } from "react-router-dom";
import { CartContext } from "../store/Cart/context";
import { addToCart } from "../store/Cart/actions";
import { FavoriteContext } from "../store/Favorites/context";
import { addToFavorite } from "../store/Favorites/actions";
export function Product() {
  // extragem functia dispatch de pe contextul de shopping cart
  const { cartDispatch } = useContext(CartContext);
  // extragem functia dispatch de pe contextul de favorite
  const { favoriteDispatch } = useContext(FavoriteContext);

  // Preluam parametrul din URL.
  let { id } = useParams();
  // In url, id-ul este codificat cu functia encodeURI. Il decodam.
  id = decodeURI(id);
  // Cerem produsul de la API si actualizam state-ul.
  const [product, setProduct] = useState({});
  useEffect(() => {
    fetch(`https://www.cheapshark.com/api/1.0/deals?id=${id}`)
      .then((response) => response.json())
      .then((product) => {
        setProduct(product);
      });
  }, [id]);

  function handleAddToCart(product) {
    // prima data apelam actiunea specifica cu payload-ul aferent
    const actionResult = addToCart(product);
    console.log(actionResult);
    // ca sa trimitem rezultatul actiunii catre state-ul global de shopping cart trebuie sa accesam functia de dispatch a state-ului (folosind hook-ul useContext), dupa care sa o apelam
    cartDispatch(actionResult);
  }

  function handleAddToFavorite(product) {
    // prima data apelam actiunea specifica cu payload-ul aferent
    const actionResult = addToFavorite(product);
    console.log(actionResult);
    // ca sa trimitem rezultatul actiunii catre state-ul global de shopping cart trebuie sa accesam functia de dispatch a state-ului (folosind hook-ul useContext), dupa care sa o apelam
    favoriteDispatch(actionResult);
  }

  // Extragem datele de inters din produs.
  // console.log(product);
  const productInfo = product.gameInfo || {};
  const { thumb, name, salePrice, retailPrice } = productInfo;

  return (
    // Afisam datele despre produs pe ecran.
    <div className="d-flex my-3 mx-2">
      <div className="w-50">
        <div>
          <img src={thumb} alt="" />
        </div>
        <h1>{name}</h1>
      </div>
      <div className="w-50">
        <p>Preț întreg: {retailPrice}$</p>
        <p>
          Preț redus: <span className="text-danger">{salePrice}$</span>
        </p>
        <Button className="m-1"
          variant="success"
          onClick={() => {
            // Construim payload-ul pe care vrem sa il trimitem catre actiunea ADD_TO_CART
            const productToAdd = {
              id,
              image: thumb,
              name: name,
              price: salePrice,
            };
            handleAddToCart(productToAdd);
          }}
        >
          Adaugă în coș
        </Button>
        <Button className="m-1"
          variant="success"
          onClick={() => {
            // Construim payload-ul pe care vrem sa il trimitem catre actiunea ADD_TO_FAVORITE
            const productToAdd = {
              id,
              image: thumb,
              name: name,
              price: salePrice,
            };
            handleAddToFavorite(productToAdd);
          }}
        >
          Adaugă la favorite
        </Button>
      </div>
    </div>
  );
}
