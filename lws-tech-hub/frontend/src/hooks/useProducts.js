import { useFetch } from "./useFetch";

export const useProduct = () => {
  const { datas: products, error, loading } = useFetch("/products");
  console.log(products);

  return { products, error, loading };
};
