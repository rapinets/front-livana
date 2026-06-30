import Loader from "@/shared/Loader/Loader";
import { useGetProductsQuery } from "../entities/product/api/productsApi";
import OurBrand from "@/widgets/OurBrand";
import JoinUs from "@/widgets/JoinUs";
import BottomHero from "@/widgets/BottomHero";
import Slider from "@/widgets/Slider";
import HomeList from "@/widgets/MainLayout/ui/HomeList";

function HomePage() {
  const { data, isLoading, isError, error } = useGetProductsQuery();

  const products = Array.isArray(data) ? data : data?.products || [];

  const errorMsg = "text-red-500 text-lg mt-2";
  let ourBrandClass = {};
  ourBrandClass.brandList =
    "grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4";
  ourBrandClass.brandContainer = "brand__container pt-15 pb-21.5";
  ourBrandClass.brandItem = "flex flex-col";
  ourBrandClass.brandTitle =
    "text-(length:--headline-three) mb-12.75 text-center";
  ourBrandClass.brandIcon = "mb-6";
  ourBrandClass.brandItemTitle = "text-(length:--headline-four) mb-2";

  const bottomHero = "flex-col md:flex-row";
  const img = "image.png";

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    console.error("Products fetch error", error);
    return (
      <div className="error__container">
        <h1 className={errorMsg}>Error loading products</h1>
      </div>
    );
  }

  return (
    <>
      <section>
        <Slider productsList={products} />
      </section>
      <section>
        <OurBrand styles={ourBrandClass} />
      </section>
      <section>
        <HomeList />
      </section>
      <section className="bg-(--light-gray)">
        <JoinUs />
      </section>
      <BottomHero styles={bottomHero} img={img} />
    </>
  );
}

export default HomePage;
