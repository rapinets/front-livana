import { selectAuthUser } from "@/features/auth";
import { getPagesObjectList } from "@/shared/config/routes/frontRoutes";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";

function FooterMenu() {
  const user = useSelector(selectAuthUser);

  const allowedRoutes = getPagesObjectList().filter(({ meta }) => {
    if (!meta.isInMenu) return false;
    if (!meta.requireAuth) return true;
    if (!user) return false;
    if (!meta.roles) return true;
    return meta?.roles.includes(user?.role);
  });

  return (
    <div className="text-white">
      <h3 className="mb-4">Menu</h3>
      <ul className="flex flex-col gap-y-3">
        {allowedRoutes.map((route) => (
          <li key={route.navigationPath}>
            <NavLink
              to={route.navigationPath}
              className="text-(length:--body-small) hover:underline"
            >
              {route.meta?.title}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterMenu;
