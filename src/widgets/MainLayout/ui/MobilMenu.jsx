import { selectAuthUser } from "@/features/auth";
import { getPagesObjectList } from "@/shared/config/routes/frontRoutes";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";
import UserInfoList from "./UserInfoList";
import LoginLink from "@/widgets/Login/LoginLink";

function MobilMenu({ onClose }) {
  const user = useSelector(selectAuthUser);

  const allowedRoutes = getPagesObjectList().filter(({ meta }) => {
    if (!meta.isInMenu) return false;
    if (!meta.requireAuth) return true;
    if (!user) return false;
    if (!meta.roles) return true;
    return meta?.roles.includes(user?.role);
  });

  const menuList =
    "flex flex-col gap-y-1 z-30 after:content-[''] after:w-full after:h-[1px] after:bg-(--border-gray) after:mt-4 after:mb-4";
  const menuItem =
    "capitalize text-[#726E8D] py-4 px-8 transition-all duration-300 ease-out hover:bg-(--border-gray)";
  const itemActive = "capitalize text-[#726E8D] py-4 px-8 bg-(--border-gray)";
  const menuBody =
    "fixed left-0 top-[5rem] w-full h-full z-10 transition-all delay-300 ease-out overflow-auto px-4 pt-[5rem] bg-white md:hidden";

  return (
    <div className={menuBody}>
      <div className={menuList}>
        {allowedRoutes.map((route) => (
          <NavLink
            key={route.navigationPath}
            to={route.navigationPath}
            className={({ isActive }) => (isActive ? itemActive : menuItem)}
            onClick={() => onClose && onClose()}
          >
            {route.meta?.title}
          </NavLink>
        ))}
      </div>
      {user ? (
        <div onClick={() => onClose && onClose()}>
          <UserInfoList />
        </div>
      ) : (
        <div onClick={() => onClose && onClose()}>
          <LoginLink />
        </div>
      )}
    </div>
  );
}

export default MobilMenu;
