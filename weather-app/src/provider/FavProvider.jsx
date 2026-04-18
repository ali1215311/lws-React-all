import { FavContext } from "../context/contexts";
import { useLocalStorage } from "../hooks/useLocalStorage";

const FavProvider = ({ children }) => {
  const [favList, setFavList] = useLocalStorage("favorites", []);

  const addToFavs = (latitude, longitude, location) => {
    setFavList([
      ...favList,
      { latitude: latitude, longitude: longitude, location: location },
    ]);
  };

  const removeFromFavs = (location) => {
    const updatedFavs = favList.filter((fav) => fav.location !== location);
    setFavList(updatedFavs);
  };

  return (
    <FavContext value={{ favList, addToFavs, removeFromFavs }}>
      {children}
    </FavContext>
  );
};
export default FavProvider;
