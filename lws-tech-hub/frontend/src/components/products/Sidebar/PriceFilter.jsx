const PriceFilter = ({ onFilter, selectedPriceRange }) => {
  //   const [selectedPriceRange, setSelectedPriceRange] = useState(null);

  //   const handleChange = (e, range) => {
  //     onFilter(e, range);
  //     if (range.id === selectedPriceRange) {
  //       setSelectedPriceRange(null);
  //     } else {
  //       setSelectedPriceRange(range.id);
  //     }
  //   };
  return (
    <>
      <div className="mb-6">
        <h4 className="font-medium text-sm mb-3 text-slate-700">Price Range</h4>
        <div className="space-y-2">
          {priceRange.map((range) => (
            <label key={range.id} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={range.minPrice === selectedPriceRange}
                name="price"
                className="w-4 h-4 text-rose-500"
                onChange={(e) => onFilter(e, range)}
              />
              <span className="ml-3 text-sm text-slate-700">
                {range.id !== 2
                  ? `$${range.minPrice} - $${range.maxPrice}`
                  : `$${range.minPrice}+`}
              </span>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};
export default PriceFilter;

const priceRange = [
  { id: 0, minPrice: "0", maxPrice: "2000" },
  { id: 1, minPrice: "2000", maxPrice: "5000" },
  { id: 2, minPrice: "5000", maxPrice: "" },
];
