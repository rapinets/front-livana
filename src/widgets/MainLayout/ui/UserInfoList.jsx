import { selectAuthUser, useLogout } from "@/features/auth";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import {
  frontAdminRoutes,
  frontMainRoutes,
} from "@/shared/config/routes/frontRoutes";
import { roles } from "@/shared/config/roles";

function UserInfoList() {
  const user = useSelector(selectAuthUser);
  const navigate = useNavigate();
  const { logoutUser } = useLogout();

  const onLogout = () => {
    logoutUser();
    navigate(frontMainRoutes.pages.HomePage.navigationPath);
  };

  const userInfoList = "flex flex-col gap-2 text-sm text-(--dark-primary)";
  const userInfoItem =
    "px-4 py-2 hover:bg-(--border-dark) transition-colors duration-300 ease-out";
  const userInfoLink = "cursor-pointer w-full block";

  return (
    <ul className={userInfoList}>
      <li className={userInfoItem}>{user?.name}</li>
      <li className={userInfoItem}>
        <Link
          to={
            user?.role === roles.admin
              ? frontAdminRoutes.pages.AdminPage.navigationPath
              : frontMainRoutes.pages.ProfilePage.navigationPath
          }
          className={userInfoLink}
        >
          {user?.role === roles.admin ? "Dashboard" : "Profile"}
        </Link>
      </li>
      <li className={userInfoItem}>
        <button onClick={onLogout} className={userInfoLink}>
          Logout
        </button>
      </li>
    </ul>
  );
}

export default UserInfoList;
