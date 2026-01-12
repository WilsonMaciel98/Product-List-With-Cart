const Cards = ({
  image,
  name,
  category,
  price,
  count,
  addToCart,
  removeFromCart,
}) => {
  return (
    <>
      <article className="flex flex-col gap-0.5">
        <div className="pb-5 mb-3 relative">
          <img
            src={image}
            className={
              count
                ? "md:w-55 w-full rounded-lg border-3 border-orange-600 transition-border duration-100 ease-in-out box-border"
                : "md:w-55 w-full rounded-lg border-3 border-transparent transition-border duration-100 ease-in-out box-border"
            }
            alt=""
          />
          {count ? (
            <div className="text-sm flex justify-between bg-orange-600 rounded-4xl py-2.5 px-3 font-semibold text-slate-900 absolute left-1/2 -translate-x-1/2 bottom-0 w-45 transition-bg-opacity duration-300 ease-in-out">
              <button
                onClick={removeFromCart}
                className="border-2 border-white rounded-full p-1 cursor-pointer"
              >
                <img src="/images/icon-decrement-quantity.svg" alt="Increase" />
              </button>
              <span className="font-semibold text-white">{count}</span>
              <button
                onClick={addToCart}
                className="border-2 border-white rounded-full p-1 cursor-pointer"
              >
                <img
                  src="./images/icon-increment-quantity.svg"
                  alt="Decrease"
                />
              </button>
            </div>
          ) : (
            <button
              onClick={addToCart}
              className="text-sm flex gap-2 active:text-orange-700 bg-white border border-orange-300 rounded-4xl py-2.5 px-8 font-semibold text-slate-900 cursor-pointer absolute right-0 bottom-0 left-1/2 -translate-x-1/2 w-45 justify-center transition-bg-opacity duration-300 ease-in-out"
            >
              <img src="/images/icon-add-to-cart.svg" alt="Add to cart" /> Add
              to cart
            </button>
          )}
        </div>
        <span className="text-orange-950 opacity-50">{category}</span>
        <h2 className="font-bold text-slate-800">{name}</h2>
        <strong className="text-orange-600 font-bold text-lg">
          ${price.toFixed(2)}
        </strong>
      </article>
    </>
  );
};

export default Cards;
