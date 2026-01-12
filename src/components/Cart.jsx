import Item from "./Item.jsx";

const Cart = ({ itens = [], deleteFromCart, confirmOrder }) => {
  const totalItems = itens.reduce((total, item) => total + item.quantity, 0);
  const valorTotal = itens.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const orderConfirmation = () => {
    confirmOrder();
  };

  const carregarItens = () => {
    return itens.map((item) => (
      <Item
        key={item.name}
        title={item.name}
        price={item.price}
        quantity={item.quantity}
        removeItem={() => deleteFromCart(item)}
      ></Item>
    ));
  };
  return (
    <>
      {itens.length == 0 ? (
        <article className="bg-white flex flex-col gap-6 items-center p-8 w-[90%] rounded-2xl">
          <h2 className="text-orange-700 font-bold text-xl self-start">
            Your Cart ({totalItems})
          </h2>
          <div className="flex flex-col items-center gap-3">
            <img
              src="/images/illustration-empty-cart.svg"
              className="w-30"
              alt=""
            />
            <span className="text-sm text-orange-800 font-semibold text-center">
              Your added items will appear here
            </span>
          </div>
        </article>
      ) : (
        <article className="bg-white flex flex-col gap-6 items-center p-8 w-[90%] rounded-2xl ">
          <h2 className="text-orange-700 font-bold text-xl self-start">
            Your Cart ({totalItems})
          </h2>
          <ul className="flex flex-col gap-5 w-full">{carregarItens()}</ul>
          <div className="flex w-full justify-between items-center">
            <p className="text-sm">Order Total</p>
            <strong className="font-bold text-xl">
              ${valorTotal.toFixed(2)}
            </strong>
          </div>
          <span className="bg-orange-50 flex p-3.5 w-full justify-center gap-4 rounded-md">
            <img className="" src="./images/icon-carbon-neutral.svg" alt="" />
            <p className="text-sm text-slate-900">
              This is a{" "}
              <strong className="font-semibold">carbon-neutral</strong> delivery
            </p>
          </span>
          <button
            onClick={orderConfirmation}
            className="bg-orange-700 text-white py-3 cursor-pointer w-full rounded-4xl"
          >
            Confirm Order
          </button>
        </article>
      )}
    </>
  );
};

export default Cart;
