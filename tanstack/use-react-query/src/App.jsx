import { useState } from "react";
import AddProduct from "./components/AddProduct";
import ProductDetails from "./components/ProductDetails";
import ProductList from "./components/ProductList";

const App = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const handleSelectProduct = (productId) => {
    setSelectedProduct(productId);
  };
  return (
    <div className="flex m-2">
      <AddProduct />
      <ProductList onProductSelection={handleSelectProduct} />
      <ProductDetails id={selectedProduct ?? "1"} />
    </div>
  );
};
export default App;
