import React, { useEffect, useState, useContext } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { CartContext } from "../store/Cart/context";
import { addToCart } from "../store/Cart/actions";
import { addToFavorite } from "../store/Favorites/actions";
import { FavoriteContext } from "../store/Favorites/context";

export function Products() {
  // Extragem functia dispatch de pe contextul de shopping cart
  const { cartDispatch } = useContext(CartContext);
  // Extragem functia dispatch de pe contextul de favorite
  const { favoriteDispatch } = useContext(FavoriteContext);
  // Luam produse de la API si actualizam state-ul.
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://www.cheapshark.com/api/1.0/deals")
      .then((response) => response.json())
      .then((products) => {
        setProducts(products);
      });
  }, []);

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

  return (
    <div className="d-flex flex-column align-items-center">
      {/* Afisam produsele pe ecran, sub forma de carduri de Bootstrap. */}
      {products.map((product) => {
        return (
          <Card key={product.dealID} style={{ width: "18rem" }} className="m-3">
            {/* Fiecare card are link-ul corespunzator catre pagina de produs. */}
            {/* Functia encodeURI transforma caracterele care nu sunt acceptate in url */}
            <Link
              to={`/product/${encodeURI(product.dealID)}`}
              className="text-dark"
            >
              <Card.Img variant="top" src={product.thumb} />
              <Card.Body>
                <Card.Title>{product.title}</Card.Title>
                <Card.Text className="text-danger">
                  {product.salePrice} $
                </Card.Text>
              </Card.Body>
            </Link>
            <Button className="m-3"
              variant="success"
              onClick={() => {
                // Construim payload-ul pe care vrem sa il trimitem catre actiunea ADD_TO_CART
                const productToAdd = {
                  id: product.dealID,
                  image: product.thumb,
                  name: product.title,
                  price: product.salePrice,
                };
                handleAddToCart(productToAdd);
              }}
            >
              Adaugă în coș
            </Button>
            <Button className="m-3"
              variant="success"
              onClick={() => {
                // Construim payload-ul pe care vrem sa il trimitem catre actiunea ADD_TO_FAVORITE
                const productToAdd = {
                  id: product.dealID,
                  image: product.thumb,
                  name: product.title,
                  price: product.salePrice,
                };
                handleAddToFavorite(productToAdd);
              }}
            >
              Adaugă la favorite
            </Button>
          </Card>
        );
      })}
    </div>
  );
}
