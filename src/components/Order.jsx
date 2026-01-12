import Item from "./Item";

const Order = ({ lista, startNewOrder, deleteFromCart }) => {
  const valorTotal = lista.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );
  const carregarItens = () => {
    return lista.map((item) => (
      <Item
        key={item.name}
        image={item.image.thumbnail}
        title={item.name}
        price={item.price}
        quantity={item.quantity}
        removeItem={() => deleteFromCart(item)}
      ></Item>
    ));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-end md:items-center z-50">
      <div className="bg-white p-8 rounded-t-xl rounded-b-none md:rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto flex flex-col gap-4">
        <img className="w-10" src="./images/icon-order-confirmed.svg" alt="" />
        <div>
          <h1 className="font-bold text-3xl w-50 md:w-100">Order Confirmed</h1>
          <p className="text-sm text-orange-900">
            We hope you enjoy your food!
          </p>
        </div>
        <ul className="bg-orange-50 p-4 rounded-lg">{carregarItens()}</ul>
        <div className="flex w-full justify-between items-center">
          <p className="text-sm">Order Total</p>
          <strong className="font-bold text-xl">
            ${valorTotal.toFixed(2)}
          </strong>
        </div>
        <button
          onClick={startNewOrder}
          className="bg-orange-700 text-white py-3 rounded-full font-semibold w-full cursor-pointer hover:bg-orange-800 transition-colors"
        >
          Start New Order
        </button>
      </div>
    </div>
  );
};

export default Order;
