import { useContext } from "react";
import { ProductContext } from "../../../context/context";

const CategoryFilter = ({ onFilter, selectedCategory }) => {
  //   const [selectedCategory, setSelectedCategory] = useState(null);
  const { categories } = useContext(ProductContext);
  //   const handleChange = (e, category) => {
  //     onFilter(e, category);
  //     if (category.id === selectedCategory) {
  //       setSelectedCategory(null);
  //     } else {
  //       setSelectedCategory(category.id);
  //     }
  //   };

  return (
    <>
      <div className="mb-6">
        <h4 className="font-medium text-sm mb-3 text-slate-700">Category</h4>
        <div className="space-y-2">
          {categories.map((category) => (
            <label
              className="flex items-center cursor-pointer"
              key={category.id}
            >
              <input
                type="checkbox"
                checked={category.name === selectedCategory}
                name="category"
                className="w-4 h-4 text-rose-500 rounded border-slate-300"
                onChange={(e) => onFilter(e, category)}
              />
              <span className="ml-3 text-sm text-slate-700">
                {category.name}
              </span>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};
export default CategoryFilter;
