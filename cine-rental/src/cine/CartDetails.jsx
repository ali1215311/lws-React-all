import { useContext } from "react";
import { MovieContext } from "../context";
import { getImgUrl } from "../utils/cine-utility";

import Remove from "../assets/delete.svg";
import Checkout from "../assets/icons/checkout.svg";

const CartDetails = ({ onClose }) => {
  //   const { cartItems, setCartItems } = useContext(MovieContext);
  const { state, dispatch } = useContext(MovieContext);
  let cartItems = state.cartItems;

  const handleRemoveItem = (id) => {
    // setCartItems(cartItems.filter((m) => m.id !== id));
    dispatch({
      type: "REMOVE_FROM_CART",
      payload: id,
    });
  };
  return (
    <>
      <div className="fixed top-0 left-0 w-screen h-screen z-50 bg-black/60 backdrop-blur-sm">
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-105 sm:max-w-150 lg:max-w-197.5 p-4 max-h-[90vh] overflow-auto">
          <div className="bg-white dark:bg-[#12141D] shadow-md rounded-2xl overflow-hidden p-5 md:p-9">
            <h2 className="text-2xl lg:text-[30px] mb-10 font-bold">
              Your Carts
            </h2>
            <div className="space-y-8 lg:space-y-12 max-h-112.5 overflow-auto mb-10 lg:mb-14">
              {cartItems.length > 0 ? (
                cartItems.map((m) => (
                  <div key={m.id} className="grid grid-cols-[1fr_auto] gap-4">
                    <div className="flex items-center gap-4">
                      <img
                        className="rounded overflow-hidden"
                        src={getImgUrl(m.cover)}
                        alt={m.title}
                        width={50}
                        height={50}
                      />
                      <div>
                        <h3 className="text-base md:text-xl font-bold">
                          {m.title}
                        </h3>
                        <p className="max-md:text-xs text-[#575A6E]">
                          {m.genre}
                        </p>
                        <span className="max-md:text-xs">${m.price}</span>
                      </div>
                    </div>
                    <div className="flex justify-between gap-4 items-center">
                      <button
                        className="bg-[#D42967] rounded-md p-2 md:px-4 inline-flex items-center space-x-2 text-white cursor-pointer"
                        onClick={() => handleRemoveItem(m.id)}
                      >
                        <img
                          className="w-5 h-5"
                          src={Remove}
                          alt="remove_btn"
                        />
                        <span className="max-md:hidden">Remove</span>
                      </button>
                    </div>
                  </div>
                ))
              ) : (
                <p className="font-semibold text-2xl text-center text-gray-600">
                  No items yet
                </p>
              )}
            </div>
            <div className="flex items-center justify-end gap-2">
              <button
                className={`rounded-md p-2 md:px-4 inline-flex items-center space-x-2 text-[#171923] text-sm ${
                  cartItems.length > 0
                    ? "cursor-pointer bg-primary"
                    : "cursor-not-allowed bg-gray-400"
                }`}
                disabled={!(cartItems.length > 0)}
                onClick={(e) => {
                  e.stopPropagation();
                }}
              >
                <img src={Checkout} width="24" height="24" alt="checkout_btn" />
                <span>Checkout</span>
              </button>
              <button
                className="cursor-pointer border border-[#74766F] rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-[#6F6F6F] dark:text-gray-200 font-semibold text-sm"
                onClick={onClose}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
export default CartDetails;
