import Dados from "../data.json";
import { useState, useEffect } from "react";
import Cards from "./Cards";
const ListaCards = ({ screen, addToCart, removeFromCart, cartItems }) => {
  const [cards, setCards] = useState([]);
  useEffect(() => {
    setCards(Dados);
  }, []);
  return (
    <div>
      <ul className="flex flex-wrap gap-6">
        {cards.map((card) => {
          const itemInCart = cartItems.find((item) => item.name === card.name);
          const quantity = itemInCart ? itemInCart.quantity : 0;
          return (
            <li key={card.name}>
              <Cards
                image={
                  screen == "Mobile" ? card.image.mobile : card.image.desktop
                }
                name={card.name}
                category={card.category}
                price={card.price}
                count={quantity}
                addToCart={() => addToCart(card)}
                removeFromCart={() => removeFromCart(card)}
              ></Cards>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default ListaCards;
