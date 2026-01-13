import React, { useContext, useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import { Link } from "react-router-dom";
import { addToFavorite } from "../store/Favorites/actions";
import { addToCart } from "../store/Cart/actions";
import { CartContext } from "../store/Cart/context";
import { ThemeContext } from "../store/Theme/context";
import { FavoriteContext } from "../store/Favorites/context";
import { setDarkTheme, setLightTheme } from "../store/Theme/actions";

export function Home() {
  // Accesam functia dispatch de modificare a state-ului de cart folosind useContext:
  // Hook-ul useContext are nevoie de denumirea contextului pe care vrem sa il accesam
  const { cartDispatch } = useContext(CartContext);
  // Extragem state-ul si dispatch-ul pentru tema aplicatiei
  const { themeState, themeDispatch } = useContext(ThemeContext);
  // Extragem state-ul si dispatch-ul pentru favorite
  const { favoriteDispatch } = useContext(FavoriteContext);

  // Cerem 4 produse de la API si actualizam state-ul.
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("https://www.cheapshark.com/api/1.0/deals?pageSize=4")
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
    const actionResult = addToFavorite(product);
    console.log(actionResult);
    favoriteDispatch(actionResult);
  }

  // Extragem valoarea temei de pe state
  const theme = themeState.theme;

  // Definim functia pentru schimbarea temei
  function handleThemeChange() {
    let actionResult;
    if (theme === "light") {
      actionResult = setDarkTheme();
      themeDispatch(actionResult);
    } else if (theme === "dark") {
      actionResult = setLightTheme();
      themeDispatch(actionResult);
    }
  }

  // Afisam pe ecran produsele venite de la API.
  return (
    <div
      className={theme === "light" ? "px-2 mx-2 bg-white" : "px-2 mx-2 bg-dark"}
    >
      <div className="d-flex flex-column align-items-center">
        <Button
          onClick={handleThemeChange}
          variant="outline-primary"
          className="mt-3"
        >
          Change app theme
        </Button>
        <p className="four-products">Primele 4 produse</p>
        {products.map((product) => {
          return (
            <Card
              key={product.dealID}
              style={{ width: "18rem" }}
              className="m-3"
            >
              {/* Fiecare card are link-ul corespunzator catre pagina de produs. */}
              {/* Functia encodeURI transforma caracterele care nu sunt acceptate in url. */}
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
              <Button
                className="m-3"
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
              <Button
                className="m-3"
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
                Adauga la favorite
              </Button>
            </Card>
          );
        })}
      </div>
      <Link to="/products">Vezi toate produsele</Link>
    </div>
  );
}
