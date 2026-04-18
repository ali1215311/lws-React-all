import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";

const AddProduct = () => {
  const queryClient = useQueryClient();

  const [state, setState] = useState({
    title: "",
    description: "",
    price: 0,
    rating: 5,
    thumbnail: "",
  });

  const { mutate, isPending, isError, error } = useMutation({
    mutationFn: (newProduct) => {
      return axios.post("http://localhost:3000/products", newProduct);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });

  const handleChange = (e) => {
    const name = e.target.name;
    const value =
      e.target.type === "number" ? e.target.valueAsNumber : e.target.value;

    setState({
      ...state,
      [name]: value,
    });
  };

  const submitData = (e) => {
    e.preventDefault();
    const newData = { ...state, id: crypto.randomUUID().toString() };
    mutate(newData);
  };

  if (isPending) return <div>Data is generating...</div>;
  if (isError) return <div>Error: {error.message}</div>;

  return (
    <>
      <div className="m-2 p-2 bg-gray-100 w-1/5 h-1/5">
        <h2 className="text-2xl my-2">Add a product</h2>
        <form className="flex flex-col" onSubmit={submitData}>
          <input
            type="text"
            value={state.title}
            name="title"
            onChange={handleChange}
            className="my-2 border p-2 rounded"
            placeholder="Enter product name"
          />
          <textarea
            type="text"
            value={state.description}
            name="description"
            onChange={handleChange}
            className="my-2 border p-2 rounded"
            placeholder="Enter product description"
          />
          <input
            type="number"
            value={state.price}
            name="price"
            onChange={handleChange}
            className="my-2 border p-2 rounded"
            placeholder="Enter product price"
          />
          <input
            type="text"
            value={state.thumbnail}
            name="thumbnail"
            onChange={handleChange}
            className="my-2 border p-2 rounded"
            placeholder="Enter product thumbnail URL"
          />

          <button
            type="submit"
            className="bg-black m-auto text-white text-xl px-3 py-1 rounded-md cursor-pointer"
          >
            Add
          </button>
        </form>
      </div>
    </>
  );
};
export default AddProduct;
