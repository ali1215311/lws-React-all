import { useContext } from "react";
import { ProductContext } from "../../context/context";
import Card from "../Card";
import LoadingCard from "./LoadingCard";
import SortOption from "./SortOption";

const ProductGrid = () => {
  const {
    data: products,
    prodErr: error,
    prodLoading: loading,
  } = useContext(ProductContext);

  if (error) return <p>{error}</p>;

  return (
    <>
      <div className="md:col-span-3">
        <SortOption products={products} />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <LoadingCard key={index} />
              ))
            : products.map((product) => (
                <Card key={product.id} product={product} />
              ))}
        </div>
      </div>
    </>
  );
};
export default ProductGrid;
