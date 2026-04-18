import { useContext, useState } from "react";
import { ProductContext } from "../../../context/context";
import { useFetch } from "../../../hooks/useFetch";
import CategoryFilter from "./CategoryFilter";
import PriceFilter from "./PriceFilter";
import RatingFilter from "./RatingFilter";

const Sidebar = () => {
  const { setData } = useContext(ProductContext);
  const [filterOpt, setFilterOpt] = useState({
    category: "",
    minPrice: "",
    maxPrice: "",
    minRating: "",
  });

  const { category, minPrice, maxPrice, minRating } = filterOpt;

  const filterString = `/products/?category=${category}&minPrice=${minPrice}&maxPrice=${maxPrice}&minRating=${minRating}`;

  useFetch(filterString, setData);

  const handleFilter = (e, sortBy) => {
    const { name, checked } = e.target;

    setFilterOpt((prev) => {
      switch (name) {
        case "category":
          return { ...prev, category: checked ? sortBy?.name : "" };
        case "price":
          return {
            ...prev,
            minPrice: checked ? sortBy?.minPrice : "",
            maxPrice: checked ? sortBy?.maxPrice : "",
          };
        case "rating":
          return {
            ...prev,
            minRating: checked ? sortBy?.minRating : "",
          };
      }
    });
  };

  return (
    <>
      <div className="md:col-span-1 space-y-4">
        <div className="soft-card p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-slate-900">Filters</h3>
            <button
              className="text-xs text-rose-500 font-semibold"
              onClick={() =>
                setFilterOpt({
                  category: "",
                  minPrice: "",
                  maxPrice: "",
                  minRating: "",
                })
              }
            >
              Clear
            </button>
          </div>

          <CategoryFilter
            onFilter={handleFilter}
            selectedCategory={filterOpt.category}
          />

          <PriceFilter
            onFilter={handleFilter}
            selectedPriceRange={filterOpt.minPrice}
          />

          <RatingFilter
            onFilter={handleFilter}
            selectedRatingRange={filterOpt.minRating}
          />
        </div>
      </div>
    </>
  );
};
export default Sidebar;
