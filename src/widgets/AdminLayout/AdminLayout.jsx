import { Outlet } from "react-router-dom";
import AdminMenu from "./ui/AdminMenu";
import Header from "./ui/Header";
import Footer from "./ui/Footer";

function AdminLayout() {
  const wrapper = "bg-(--gray-1)";
  const container = "p-4 grid grid-cols-5 gap-4 h-full";

  return (
    <div className={wrapper}>
      <Header />
      <div className={container}>
        <div>
          <AdminMenu />
        </div>
        <div className="col-span-4 row-span-2">
          <Outlet />
        </div>
        <div className="self-end-safe">
          <Footer />
        </div>
      </div>
    </div>
  );
}

export default AdminLayout;
