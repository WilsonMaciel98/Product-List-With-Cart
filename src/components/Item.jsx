function Item({ title, price, quantity, removeItem, image }) {
  return (
    <>
      <li className="border-b border-stone-300 pb-5">
        <div className="flex justify-between items-center">
          <div className="flex gap-4 items-center">
            {image && (
              <img src={image} alt="" className="w-12 h-12 rounded-md" />
            )}
            <div className="flex flex-col gap-2 ">
              <h3 className="text-sm font-bold text-slate-900">{title}</h3>
              <div className="flex gap-3 ">
                <span className="text-sm text-orange-700 font-bold">
                  {quantity}x
                </span>
                <span className="text-sm text-orange-950">
                  @ ${price.toFixed(2)}
                </span>
                {!image && (
                  <span className="text-sm text-orange-900 font-semibold">
                    ${(price * quantity).toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {image && (
              <strong className="text-slate-900 font-bold">
                ${(price * quantity).toFixed(2)}
              </strong>
            )}
            <button
              onClick={removeItem}
              className="cursor-pointer rounded-full border-3 border-stone-400 flex size-5"
            >
              <img src="./images/icon-remove-item.svg" alt="" />
            </button>
          </div>
        </div>
      </li>
    </>
  );
}

export default Item;
