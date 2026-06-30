import {
  useGetFavoritesListQuery,
  useRemoveFavoriteMutation,
} from "@/entities/favorites/api/favoritesApi.js";
import Icon from "@/shared/Icon";
import Loader from "@/shared/Loader/Loader";
import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import { BASE_URL } from "@/shared/config/apiUrls";
import { useSelector } from "react-redux";
import { selectAccessToken } from "@/features/auth/api/authSlice";

function FavoritesList() {
  const accessToken = useSelector(selectAccessToken);
  const {
    data: favoritesData,
    isLoading: isFavoritesLoading,
    isError: isFavoritesError,
  } = useGetFavoritesListQuery(undefined, { skip: !accessToken });
  const [removeFavorites] = useRemoveFavoriteMutation();
  console.log("Favorites data:", favoritesData);
  const errorMsg = "text-red-500 text-lg mt-2";
  const productsList =
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-[2.75rem]";
  const productFigure =
    "w-[17.5rem] h-[28rem] overflow-hidden aspect-[304/448] bg-(--border-dark)";
  const closeButton = "cursor-pointer";
  const closeIcon =
    "hover:scale-125 transition-transform duration-300 ease-out";

  if (isFavoritesLoading) {
    return <Loader />;
  }

  if (isFavoritesError) {
    return (
      <div className={errorMsg}>Error occurred while fetching favorites.</div>
    );
  }

  const favoritesList = favoritesData?.data?.products || [];

  return (
    <ul className={productsList}>
      {favoritesList.map((favorite) => (
        <li key={favorite._id} className="flex justify-between gap-x-4">
          <a
            href={frontMainRoutes.pages.ProductPage.navigationPath(
              favorite.product._id,
            )}
            className="transition-transform duration-300 hover:scale-105"
          >
            <figure className={productFigure}>
              <img
                crossOrigin="anonymous"
                src={
                  favorite.product?.photo
                    ? `${BASE_URL}/${favorite.product.photo}`
                    : `${BASE_URL}/images/nophoto.webp`
                }
                alt={favorite.product.name}
              />
            </figure>
            <div>
              <h4 className="text-(--headline-four)">
                {favorite.product.name}
              </h4>
              <span className="text-(--body-large)">
                $ {favorite.product.price}
              </span>
            </div>
          </a>
          <div className="flex flex-col items-center gap-y-2 pt-0.5">
            <button
              onClick={() => removeFavorites(favorite.product._id)}
              className={closeButton}
            >
              <Icon id="close" width={20} height={20} className={closeIcon} />
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default FavoritesList;
