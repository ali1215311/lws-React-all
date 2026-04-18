const RatingFilter = ({ onFilter, selectedRatingRange }) => {
  //   const [selectedRatingRange, setSelectedRatingRange] = useState(null);

  //   const handleChange = (e, rating) => {
  //     onFilter(e, rating);
  //     if (rating.id === selectedRatingRange) {
  //       setSelectedRatingRange(null);
  //     } else {
  //       setSelectedRatingRange(rating.id);
  //     }
  //   };
  return (
    <>
      <div>
        <h4 className="font-medium text-sm mb-3 text-slate-700">Rating</h4>
        <div className="space-y-2">
          {ratingRange.map((rating) => (
            <label key={rating.id} className="flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={rating.minRating === selectedRatingRange}
                name="rating"
                className="w-4 h-4 text-rose-500 rounded border-slate-300"
                onChange={(e) => onFilter(e, rating)}
              />
              <span className="ml-3 text-sm text-slate-700">
                {rating.minRating} ⭐ & up
              </span>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};
export default RatingFilter;

const ratingRange = [
  { id: 0, minRating: "3.5" },
  { id: 1, minRating: "4.0" },
  { id: 2, minRating: "4.5" },
];
