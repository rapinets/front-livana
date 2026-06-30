import { useSelector } from "react-redux";
import { getPagesObjectList } from "@/shared/config/routes/frontRoutes";
import { selectAuthUser } from "@/features/auth/api/authSlice";
import { NavLink } from "react-router-dom";

function MainMenu() {
  const user = useSelector(selectAuthUser);

  const allowedRoutes = getPagesObjectList().filter(({ meta }) => {
    if (!meta.isInMenu) return false;
    if (!meta.requireAuth) return true;
    if (!user) return false;
    if (!meta.roles) return true;
    return meta?.roles.includes(user?.role);
  });

  const menuList =
    "flex flex-row items-center gap-x-2 gap-y-1 md:gap-y-3 flex-wrap";
  const menuItem =
    "capitalize text-[#726E8D] py-4 px-8 transition-all duration-300 ease-out hover:bg-(--border-gray)";
  const itemActive = "capitalize text-[#726E8D] py-4 px-8 bg-(--border-gray)";

  return (
    <nav>
      <div className={menuList}>
        {allowedRoutes.map((route) => (
          <NavLink
            key={route.navigationPath}
            to={route.navigationPath}
            className={({ isActive }) => (isActive ? itemActive : menuItem)}
          >
            {route.meta?.title}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default MainMenu;
