import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const retrieveProducts = async ({ queryKey }) => {
  const response = await axios.get(
    `http://localhost:3000/products?_page=${queryKey[1].page}&_per_page=5`,
  );
  return response.data;
};

const ProductList = ({ onProductSelection }) => {
  const [page, setPage] = useState(1);
  const {
    isLoading,
    isError,
    error,
    data: products,
  } = useQuery({
    queryKey: ["products", { page }],
    queryFn: retrieveProducts,
  });

  if (isLoading) return <div>Fetching products...</div>;
  if (isError) return <div>An error occured: {error.message}</div>;

  return (
    <>
      <div className="flex flex-col justify-center items-center w-3/5">
        <h2 className="text-3xl my-2">
          <ul className="flex flex-wrap justify-center items-center">
            {products.data &&
              products.data.map((product) => (
                <li
                  key={product.id}
                  className="flex flex-col items-center m-2 border rounded-sm"
                  onClick={() => onProductSelection(product.id)}
                >
                  <img
                    src={product.thumbnail}
                    alt={product.title}
                    className="object-cover h-64 w-96 rounded-sm"
                  />
                  <p>{product.title}</p>
                </li>
              ))}
          </ul>
        </h2>
      </div>
      <div className="flex my-10 justify-center items-center gap-8">
        {products.prev && (
          <button
            className="p-6 bg-gray-300 text-xl font-semibold cursor-pointer"
            onClick={() => setPage(products.prev)}
          >
            Prev
          </button>
        )}
        {products.next && (
          <button
            className="p-6 bg-gray-300 text-xl font-semibold cursor-pointer"
            onClick={() => setPage(products.next)}
          >
            Next
          </button>
        )}
      </div>
    </>
  );
};
export default ProductList;
