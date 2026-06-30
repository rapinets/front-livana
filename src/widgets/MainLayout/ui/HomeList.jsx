import { useGetLastByCategoryQuery } from "@/entities/product/api/productsApi";
import ProductCard from "@/entities/product/ui/ProductCard";
import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import Loader from "@/shared/Loader/Loader";
import { Link } from "react-router-dom";

function HomeList() {
  const {
    data: lastCategoryData,
    isLoading,
    isError,
    error,
  } = useGetLastByCategoryQuery();

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    return (
      <div className="error__container">
        <h1 className="text-red-500 text-lg mt-2">Error loading categories</h1>
        <p className="text-(--dark-gray)">
          {error?.message || error?.data || "Please try again."}
        </p>
      </div>
    );
  }

  const productsList =
    "grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-y-10 gap-x-4 mb-[2.75rem]";

  return (
    <>
      {lastCategoryData.categories?.map((category) => (
        <div key={category.id} className="products__container">
          <div className="pb-14 pt-20">
            <h2 className="text-(length:--headline-two) mb-8.25 capitalize">
              {category.name}
            </h2>
            <ul className={productsList}>
              {category.products?.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </ul>
            <div className="flex justify-center">
              <Link
                to={frontMainRoutes.pages.ProductsPage.navigationPath}
                className="medium-light-grey-btn"
              >
                View collection
              </Link>
            </div>
          </div>
        </div>
      ))}
    </>
  );
}

export default HomeList;
