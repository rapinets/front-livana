import { frontAdminRoutes } from "@/shared/config/routes/frontRoutes";

function AdminMenu() {
  const menuLink =
    "p-2 rounded text-black text-(--body-small) block text-center w-full hover:text-(--blue-1) hover:bg-(--blue-1)/10 transition-colors duration-300 ease-out";

  return (
    <div className="rounded-[0.875rem] p-2 bg-white">
      <ul className="flex flex-col gap-y-0.5">
        <li>
          <a
            href={frontAdminRoutes.pages.AdminPage.navigationPath}
            className={menuLink}
          >
            Home
          </a>
        </li>
        <li>
          <a
            href={frontAdminRoutes.pages.UsersPage.navigationPath}
            className={menuLink}
          >
            Users
          </a>
        </li>
        <li>
          <a
            href="#"
            className={menuLink}
          >
            Settings
          </a>
        </li>
      </ul>
    </div>
  );
}

export default AdminMenu;
