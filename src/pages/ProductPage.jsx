import { Link, useParams } from "react-router-dom";
import ProductDetails from "@/entities/product/ui/ProductDetails";
import {
  useGetByIdQuery,
  useGetProductsQuery,
} from "@/entities/product/api/productsApi";
import Loader from "@/shared/Loader/Loader";
import SliderCard from "@/widgets/SliderCard";
import OurBrand from "@/widgets/OurBrand";
import BottomHero from "@/widgets/BottomHero";
import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import { BASE_URL } from "@/shared/config/apiUrls";

function ProductPage() {
  const { id } = useParams();

  const {
    data: product,
    isLoading,
    isError,
  } = useGetByIdQuery(id, {
    skip: !id,
  });

  const query = {};
  query.category = product?.category._id;

  const {
    data: relatedProducts,
    isLoading: isRelatedLoading,
    isError: isRelatedError,
  } = useGetProductsQuery({ filters: query });

  const relatedProductsList = Array.isArray(relatedProducts)
    ? relatedProducts
    : relatedProducts?.products || [];

  const errorMsg = "text-red-500 text-lg mt-2";

  let ourBrandClass = {};
  ourBrandClass.brandList =
    "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4";
  ourBrandClass.brandContainer = "brand__container pt-15 pb-21.5";
  ourBrandClass.brandItem = "flex flex-col bg-(--light-gray)";
  ourBrandClass.brandTitle =
    "text-(length:--headline-three) mb-12.75 text-center";
  ourBrandClass.brandIcon = "mb-6";
  ourBrandClass.brandItemTitle = "text-(length:--headline-four) mb-2";

  if (isLoading || isRelatedLoading) {
    return <Loader />;
  }

  if (isError || isRelatedError) {
    console.error("Products fetch error");
    return (
      <div className="error__container">
        <h1 className={errorMsg}>Error loading products</h1>
      </div>
    );
  }
  return (
    <>
      <section>
        <ProductDetails product={product} BASE_URL={BASE_URL} />
      </section>
      <section className="slide__container py-16">
        <h4 className="text-(length:--headline-four) mb-9 md:text-(length:--headline-two)">
          You might also love these
        </h4>
        <SliderCard productsList={relatedProductsList} />
        <div className="flex justify-center">
          <Link
            to={frontMainRoutes.pages.ProductsPage}
            className="medium-light-grey-btn"
          >
            See collection
          </Link>
        </div>
      </section>
      <OurBrand styles={ourBrandClass} />
      <BottomHero
        styles="flex-col-reverse md:flex-row-reverse"
        img="image3.png"
      />
    </>
  );
}

export default ProductPage;
