import { useCallback, useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { ProductContext } from "../context";

const ProductProvider = ({ children }) => {
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [categories, setCategories] = useState([]);

  const initialize = useCallback((fetched) => {
    setData(fetched);
    setOriginalData(fetched);
  }, []);

  const { error: prodErr, loading: prodLoading } = useFetch(
    "/products",
    initialize,
  );
  const { error: catErr, loading: catLoading } = useFetch(
    "/categories",
    setCategories,
  );

  return (
    <ProductContext
      value={{
        data,
        setData,
        originalData,
        setOriginalData,
        prodErr,
        catErr,
        prodLoading,
        catLoading,
        categories,
      }}
    >
      {children}
    </ProductContext>
  );
};
export default ProductProvider;
