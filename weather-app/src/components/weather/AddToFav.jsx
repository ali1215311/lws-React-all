import { useContext, useEffect, useState } from "react";
import FavIconRed from "../../assets/heart-red.svg";
import FavIcon from "../../assets/heart.svg";
import { FavContext, WeatherContext } from "../../context/contexts";
const AddToFav = () => {
  const [isFavorite, setIsFavorite] = useState(false);

  const { favList, addToFavs, removeFromFavs } = useContext(FavContext);
  const { weatherData } = useContext(WeatherContext);
  const { location, latitude, longitude } = weatherData;

  const handleToggleFav = () => {
    const found = favList.find((fav) => fav.location === location);

    if (!found) {
      addToFavs(latitude, longitude, location);
    } else {
      removeFromFavs(location);
    }
    setIsFavorite((prev) => !prev);
  };

  useEffect(() => {
    const found = favList.find((fav) => fav.location === location);
    setIsFavorite(found);
  }, [favList, location]);

  return (
    <>
      <div className="md:col-span-2">
        <div className="flex items-center justify-end space-x-6">
          <button
            className="text-sm md:text-base inline-flex items-center space-x-2 px-3 py-1.5 rounded-md bg-[#C5C5C54D]"
            onClick={handleToggleFav}
          >
            <span>Add to Favourite</span>
            <img src={isFavorite ? FavIconRed : FavIcon} alt="" />
          </button>
        </div>
      </div>
    </>
  );
};
export default AddToFav;
