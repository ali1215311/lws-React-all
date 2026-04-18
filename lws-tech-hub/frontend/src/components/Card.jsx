import { useContext } from "react";
import { CartContext } from "../context/context";
import { getImage } from "../utils/image";

const Card = ({ product }) => {
  const { cart, addItem, deleteItem } = useContext(CartContext);

  const isItemInCart = cart.some((item) => item.product.id === product.id);
  const cartItemId = cart.find((item) => item.product.id === product.id)?.id;

  const toggleCart = (productId) => {
    if (isItemInCart) {
      deleteItem(cartItemId);
    } else {
      addItem(productId);
    }
  };

  return (
    <>
      <div className="soft-card overflow-hidden hover:-translate-y-1 transition-all">
        <div className="aspect-square bg-linear-to-br from-slate-100 via-white to-rose-50 flex items-center justify-center">
          <img
            src={getImage(product.image)}
            alt={product.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-semibold text-lg text-slate-900 line-clamp-2">
              {product.title}
            </h3>
          </div>
          <div className="flex items-center gap-2 text-sm">
            <span className="text-amber-500">⭐ {product.rating_rate}</span>
            <span className="text-slate-500">
              ({product.rating_count} reviews)
            </span>
          </div>
          {/* <!-- create date --> */}
          <p className="text-slate-500 text-sm">
            Upload on: <span className="font-semibold">15 Nov 2025</span>
          </p>

          <p className="text-slate-600 text-sm line-clamp-2">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-slate-900">
              ${product.price}
            </span>
            <span className="text-sm text-emerald-600 font-medium">
              In Stock ({product.stock})
            </span>
          </div>
          <button
            className={`w-full  py-2.5 rounded-lg font-semibold ${isItemInCart ? "bg-rose-100 text-rose-600 hover:bg-rose-200" : "button-primary"}`}
            onClick={() => toggleCart(product.id)}
          >
            {isItemInCart ? "Remove from Cart" : "Add to Cart"}
            {/* Add to Cart */}
          </button>
        </div>
      </div>
    </>
  );
};
export default Card;
