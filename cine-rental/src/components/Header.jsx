import { useContext, useState } from "react";
import Moon from "../assets/icons/moon.svg";
import Sun from "../assets/icons/sun.svg";
import Logo from "../assets/logo.svg";
import Ring from "../assets/ring.svg";
import Cart from "../assets/shopping-cart.svg";
import CartDetails from "../cine/CartDetails";
import { MovieContext, ThemeContext } from "../context";
const Header = () => {
  const [showCart, setShowCart] = useState(false);

  const { darkTheme, setDarkTheme } = useContext(ThemeContext);
  // const { cartItems } = useContext(MovieContext);
  const { state } = useContext(MovieContext);
  let cartItems = state.cartItems;
  const handleShowCart = () => {
    setShowCart(true);
  };
  return (
    <>
      <header>
        {showCart && <CartDetails onClose={() => setShowCart(false)} />}
        <nav className="container flex items-center justify-between space-x-10 py-6">
          <a href="index.html">
            <img src={Logo} width="139" height="26" alt="logo" />
          </a>

          <ul className="flex items-center space-x-5">
            <li>
              <a
                className="bg-primary/20 dark:bg-primary/7 rounded-lg backdrop-blur-[2px] p-1 inline-block"
                href="#"
              >
                <img src={Ring} width="24" height="24" alt="ring" />
              </a>
            </li>
            <li>
              <button
                className="bg-primary/20 dark:bg-primary/7 rounded-lg backdrop-blur-[2px] p-1 inline-block cursor-pointer"
                onClick={() => setDarkTheme(!darkTheme)}
              >
                <img
                  src={darkTheme ? Sun : Moon}
                  width="24"
                  height="24"
                  alt={`${darkTheme ? "sun" : "moon"}`}
                />
              </button>
            </li>
            <li>
              <button
                className="cursor-pointer bg-primary/20 dark:bg-primary/7 rounded-lg backdrop-blur-[2px] p-1 inline-block relative"
                onClick={handleShowCart}
              >
                <img src={Cart} width="24" height="24" alt="cart" />
                {cartItems.length > 0 && (
                  <span className="font-semibold text-white rounded-full bg-green-400 w-6 inline-block absolute top-0 -right-3">
                    {cartItems.length}
                  </span>
                )}
              </button>
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
};
export default Header;
