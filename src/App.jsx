import "./App.css";
import Cart from "./components/Cart";
import ListaCards from "./components/ListaCards";
import Order from "./components/Order";
import { useState, useEffect } from "react";
function App() {
  const [screen, setScreen] = useState("Desktop");
  const [itens, setItens] = useState([]);
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  useEffect(() => {
    function handleResize() {
      if (window.innerWidth <= 768) {
        setScreen("Mobile");
      } else {
        setScreen("Desktop");
      }
    }
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (orderConfirmed && itens.length === 0) {
      setOrderConfirmed(false);
    }
  }, [itens, orderConfirmed]);

  function addToCart(item) {
    setItens((prev) => {
      const itemExists = prev.find((i) => i.name === item.name);
      if (itemExists) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  }

  function removeFromCart(item) {
    setItens((prev) => {
      const itemExists = prev.find((i) => i.name === item.name);
      if (itemExists.quantity === 1) {
        return prev.filter((i) => i.name !== item.name);
      }
      return prev.map((i) =>
        i.name === item.name ? { ...i, quantity: i.quantity - 1 } : i
      );
    });
  }

  function deleteFromCart(item) {
    setItens((prev) => prev.filter((i) => i.name !== item.name));
  }

  function confirmOrder() {
    setOrderConfirmed(true);
  }

  function startNewOrder() {
    setOrderConfirmed(false);
    setItens([]);
  }

  return (
    <div className="h-auto bg-orange-50 grid md:grid-cols-[70%_30%] grid-cols-1 py-10 relative">
      <div className="flex justify-center md:pl-25 pl-5 flex-col pr-5 py-10 md:py-0 gap-6">
        <h1 className="font-bold text-3xl tracking-wide">Desserts</h1>
        <ListaCards
          screen={screen}
          addToCart={addToCart}
          removeFromCart={removeFromCart}
          cartItems={itens}
        ></ListaCards>
      </div>
      <div className="flex justify-center items-start md:pr-5 pr-0">
        <Cart
          itens={itens}
          deleteFromCart={deleteFromCart}
          confirmOrder={confirmOrder}
        ></Cart>
      </div>
      {orderConfirmed && (
        <Order
          lista={itens}
          startNewOrder={startNewOrder}
          deleteFromCart={deleteFromCart}
        />
      )}
    </div>
  );
}

export default App;
