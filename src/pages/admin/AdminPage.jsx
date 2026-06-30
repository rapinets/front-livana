import ProductsList from "@/widgets/admin/ProductsList";
import { Link } from "react-router-dom";
import { frontAdminRoutes } from "@/shared/config/routes/frontRoutes";

function AdminPage() {
  const title = "text-(--gray-2) text-(length:--headline-one) font-bold";

  return (
    <div className="rounded-[0.875rem] bg-white py-6">
      <div className="flex justify-between items-center px-6 pb-6">
        <h2 className={title}>Products</h2>
        <Link
          to={frontAdminRoutes.pages.ProductCreatePage.navigationPath}
          className="medium-primary-btn"
        >
          Add product
        </Link>
      </div>
      <ProductsList />
    </div>
  );
}

export default AdminPage;
