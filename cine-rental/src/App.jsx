import { useReducer, useState } from "react";
import { MovieContext, ThemeContext } from "./context";
import Page from "./pages/Page";
import { cartReducer, initialState } from "./reducer/CartReducer";

const App = () => {
  // const [cartItems, setCartItems] = useState([]);
  const [state, dispatch] = useReducer(cartReducer, initialState);
  const [darkTheme, setDarkTheme] = useState(true);
  return (
    <>
      <ThemeContext value={{ darkTheme, setDarkTheme }}>
        {/* <MovieContext value={{ cartItems, setCartItems }}>
          <Page />
        </MovieContext> */}
        <MovieContext value={{ state, dispatch }}>
          <Page />
        </MovieContext>
      </ThemeContext>
    </>
  );
};
export default App;
