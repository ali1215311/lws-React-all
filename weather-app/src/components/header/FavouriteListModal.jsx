import { useContext } from "react";
import { FavContext, LocationContext } from "../../context/contexts";

const FavouriteListModal = () => {
  const { favList } = useContext(FavContext);
  const { setSelectedLocation } = useContext(LocationContext);
  return (
    <>
      <div className="max-w-xs py-4 bg-white rounded-md border-gray-500 absolute right-0 top-16 text-black shadow-lg ">
        <h3 className="text-lg font-bold px-4">Favourite Locations</h3>
        <ul className="space-y-2 mt-4 *:py-2 *:px-4 *:cursor-pointer">
          {favList.length > 0 ? (
            favList.map((fav) => (
              <li
                key={fav.location}
                className="hover:bg-gray-200"
                onClick={() => setSelectedLocation(fav)}
              >
                {fav.location}
              </li>
            ))
          ) : (
            <p>No favorites added yet!</p>
          )}
        </ul>
      </div>
    </>
  );
};
export default FavouriteListModal;
