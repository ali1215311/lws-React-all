import { useContext } from "react";
import { ProductContext } from "../../context/context";

const SortOption = ({ products }) => {
  const { data, setData: setProducts } = useContext(ProductContext);

  const handleSort = (e) => {
    const value = e.target.value;
    let sorted = [...data];
    switch (value) {
      case "newest":
        sorted.sort((a, b) => new Date(b?.createdAt) - new Date(a?.createdAt));
        break;
      case "oldest":
        sorted.sort((a, b) => new Date(a?.createdAt) - new Date(b?.createdAt));
        break;
      case "lowToHigh":
        sorted.sort((a, b) => a.price - b.price);
        break;
      case "highToLow":
        sorted.sort((a, b) => b.price - a.price);
        break;
    }
    setProducts(sorted);
  };
  return (
    <>
      <div className="flex items-center justify-between mb-6">
        <p className="text-slate-600">Showing {products.length} products</p>
        <div className="flex items-center gap-2">
          <label htmlFor="sort" className="text-sm font-medium text-slate-700">
            Sort by:
          </label>
          <select
            id="sort"
            className="px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-rose-300 bg-white"
            onChange={handleSort}
          >
            <option value={"newest"}>Newest</option>
            <option value={"oldest"}>Oldest</option>
            <option value={"lowToHigh"}>Price: Low to High</option>
            <option value={"highToLow"}>Price: High to Low</option>
          </select>
        </div>
      </div>
    </>
  );
};
export default SortOption;
