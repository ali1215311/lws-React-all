import { useContext } from "react";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { RouteContext } from "./context/context";
import Cart from "./pages/Cart";
import Home from "./pages/Home";

const App = () => {
  const { route } = useContext(RouteContext);
  let component;
  switch (route) {
    case "/home":
      component = <Home />;
      break;
    case "/cart":
      component = <Cart />;
      break;
    default:
      component = "Nothing found";
  }

  return (
    <>
      <Header />
      <main className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {component}
      </main>
      <Footer />
    </>
  );
};
export default App;
