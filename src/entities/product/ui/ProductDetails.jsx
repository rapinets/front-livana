import { useState } from "react";
import Loader from "@/shared/Loader/Loader";
import {
  frontMainRoutes,
  frontSecondRoutes,
} from "@/shared/config/routes/frontRoutes";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { useAddProductToCartMutation } from "@/entities/cart/api/cartApi.js";
import { selectAuthUser } from "@/features/auth/api/authSlice";
import { useAddFavoriteMutation } from "@/entities/favorites/api/favoritesApi.js";

function ProductDetails({ product, BASE_URL }) {
  const navigate = useNavigate();
  const user = useSelector(selectAuthUser);
  const [savedToFavorites, setSavedToFavorites] = useState(false);
  const [addProductToCart] = useAddProductToCartMutation();
  const [addFavorite] = useAddFavoriteMutation();

  const handleAddToCart = async () => {
    try {
      await addProductToCart({ productId: product._id }).unwrap();

      navigate(frontMainRoutes.pages.CartPage.navigationPath);
    } catch (error) {
      console.error("Error adding product to cart:", error);
    }
  };

  const handleSaveToFavorites = async () => {
    if (!user) {
      navigate(frontSecondRoutes.pages.LoginPage.navigationPath);
      return;
    }
    try {
      await addFavorite({ productId: product._id }).unwrap();
      setSavedToFavorites(true);
    } catch (error) {
      console.error("Error saving product to favorites:", error);
    }
  };

  if (!product) {
    return <Loader />;
  }

  const cardFigure =
    "aspect-[390/380] h-[380px] overflow-hidden bg-(--border-dark) md:h-[661px]";
  const cardDetails =
    "flex flex-col items-center gap-y-7 md:basis-[50%] md:items-start";
  const cardHeader =
    'flex flex-col items-center gap-y-3 w-full after:content-[""] after:w-full after:h-[1px] after:bg-(--border-gray) md:items-start';
  const cardBody = "flex flex-col items-center gap-y-7 md:items-start";
  const dimensionsItem = "flex flex-col items-center gap-y-1";
  const cardFooter =
    "flex flex-col justify-between items-center gap-x-3 gap-y-3.5 md:flex-row-reverse md:items-start";

  return (
    <div className="bg-(--light-gray)">
      <div className="card__container flex flex-col items-center gap-y-7 md:flex-row md:gap-x-16.75 md:py-12.5">
        <figure className={cardFigure}>
          <img
            crossOrigin="anonymous"
            src={
              product?.photo
                ? `${BASE_URL}/${product.photo}`
                : `${BASE_URL}/images/nophoto.webp`
            }
            alt={product?.name}
          />
        </figure>
        <div className={cardDetails}>
          <div className={cardHeader}>
            <h3 className="text-(length:--headline-three) capitalize md:text-(length:--headline-one)">
              {product?.name}
            </h3>
            <span className="text-(length:--headline-four) md:text-(length:--headline-tree)">
              ${product?.price}
            </span>
          </div>
          <div className={cardBody}>
            <div>
              <h5 className="text-(length:--headline-five) md:mb-3.5">
                Product description
              </h5>
              <p className="text-(length:--body-small) text-justify w-73.75 md:w-full">
                {product?.description}
              </p>
            </div>
            <div>
              <h5 className="text-(length:--headline-five) flex flex-col gap-y-3 after:content-[''] after:w-full after:h-px after:bg-(--border-gray) mb-4 md:mb-6">
                Dimensions and quantity
              </h5>
              <div className="flex justify-between items-center gap-x-6">
                <div className="flex gap-x-6 justify-between after:content-[''] after:w-px after:h-13 after:bg-(--border-gray)">
                  <div className={dimensionsItem}>
                    <span className="mb-4 text-(length:--body-small)">
                      Width
                    </span>
                    <span className="text-(length:--body-small)">
                      {product?.width}
                    </span>
                  </div>
                </div>
                <div className="flex gap-x-6 justify-between after:content-[''] after:w-px after:h-13 after:bg-(--border-gray)">
                  <div className={dimensionsItem}>
                    <span className="mb-4 text-(length:--body-small)">
                      Height
                    </span>
                    <span className="text-(length:--body-small)">
                      {product?.height}
                    </span>
                  </div>
                </div>
                <div>
                  <div className={dimensionsItem}>
                    <span className="mb-4 text-(length:--body-small)">
                      Quantity
                    </span>
                    <span className="text-(length:--body-small)">
                      {product?.amount}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className={cardFooter}>
            <button
              className={`medium-white-btn max-md:w-73.75 ${savedToFavorites ? "medium-white-btn:disabled max-md:w-73.75" : ""}`}
              onClick={handleSaveToFavorites}
            >
              {savedToFavorites ? "Saved to favorites" : "Save to favorites"}
            </button>
            <button
              type="button"
              className="medium-primary-btn max-md:w-73.75"
              onClick={handleAddToCart}
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
