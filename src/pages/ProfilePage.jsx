import { selectAuthUser } from "@/features/auth";
import { useSelector } from "react-redux";
import FavoritesList from "@/entities/favorites/ui/FavoritesList";
import { BASE_URL } from "@/shared/config/apiUrls";

function ProfilePage() {
  const user = useSelector(selectAuthUser);

  const profileFigure =
    "aspect-[390/380] h-[380px] overflow-hidden bg-(--border-dark) md:h-[661px]";

  return (
    <>
      <div className="bg-(--light-gray)">
        <div className="profile__container flex flex-col items-center gap-y-7 md:flex-row md:gap-x-16.75 md:py-12.5">
          <figure className={profileFigure}>
            <img
              crossOrigin="anonymous"
              src={
                user?.avatar
                  ? `${BASE_URL}${user.avatar}`
                  : `${BASE_URL}/images/photo-not-available.jpg`
              }
              alt={user?.name || "Photo not available"}
            />
          </figure>
          <div className="flex flex-col items-center gap-y-7 md:basis-[50%] md:items-start">
            <h1 className="text-(length:--headline-one) bold">
              {user?.name}{" "}
              <span className="text-(--gray-1) text-(length:--body-small)">
                ({user?.role})
              </span>
            </h1>
            <p className="text-(length:--body-large)">{user?.email}</p>
          </div>
        </div>
      </div>
      <section>
        <div className="favorites__container py-16">
          <h2 className="text-(length:--headline-four) mb-9 md:text-(length:--headline-two)">
            Your Favorites
          </h2>
          <FavoritesList />
        </div>
      </section>
    </>
  );
}

export default ProfilePage;
