import { useContext, useState } from "react";
import { MovieContext, ThemeContext } from "../context";
import { getImgUrl } from "../utils/cine-utility";
import MovieDetails from "./MovieDetails";
import Rating from "./Rating";

import toast, { Toaster } from "react-hot-toast";
import Cart from "../assets/tag.svg";

const MovieCard = ({ movie }) => {
  const [showModal, setShowModal] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  const { darkTheme } = useContext(ThemeContext);
  // const { cartItems, setCartItems } = useContext(MovieContext);
  const { state, dispatch } = useContext(MovieContext);

  let cartItems = state.cartItems;
  let found = cartItems.find((m) => m.id === movie.id);

  const handleModalClose = () => {
    setSelectedMovie(null);
    setShowModal(false);
  };
  const handleMovieSelection = () => {
    setSelectedMovie(movie);
    setShowModal(true);
  };
  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (!found) {
      // setCartItems([...cartItems, movie]);
      dispatch({
        type: "ADD_TO_CART",
        payload: movie,
      });
      toast.success(`${movie.title} -> Added to cart succesfully!`);
    }
  };

  return (
    <>
      {showModal && (
        <MovieDetails
          movie={selectedMovie}
          onClose={handleModalClose}
          onAddToCart={handleAddToCart}
          found={found}
        />
      )}
      <figure
        className="flex flex-col justify-between p-4 border border-black/10 shadow-sm dark:border-white/10 rounded-xl cursor-pointer"
        onClick={handleMovieSelection}
      >
        <img
          className="w-full object-cover"
          src={getImgUrl(movie.cover)}
          alt={movie.title}
        />
        <figcaption className="pt-4">
          <h3 className="text-xl mb-1">{movie.title}</h3>
          <p className="text-[#575A6E] text-sm mb-2">{movie.genre}</p>
          <div className="flex items-center space-x-1 mb-5">
            <Rating value={movie.rating} />
          </div>
          <button
            className={` w-full rounded-lg py-2 px-5 flex items-center justify-center gap-2 text-[#171923] font-semibold text-sm ${
              !found
                ? "bg-primary cursor-pointer"
                : "bg-gray-600 cursor-not-allowed"
            }`}
            onClick={(e) => {
              handleAddToCart(e);
            }}
            disabled={found}
          >
            {!found ? (
              <>
                <img src={Cart} alt="" />{" "}
                <span>${movie.price} | Add to Cart</span>
              </>
            ) : (
              <span>Added to Cart</span>
            )}
          </button>
          <Toaster
            position="top-center"
            toastOptions={{
              duration: 1500,
              style: {
                background: `${darkTheme ? "#12141D" : "white"}`,
                color: `${!darkTheme ? "#12141D" : "white"}`,
              },
            }}
          />
        </figcaption>
      </figure>
    </>
  );
};
export default MovieCard;
