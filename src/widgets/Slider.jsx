import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
// import 'swiper/css/autoplay';
import { Link } from "react-router-dom";
import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import { BASE_URL } from "@/shared/config/apiUrls";

function Slider({ productsList }) {
  const sliderTextWrapper =
    " p-4 md:p-15 flex flex-col md:basis-2/3 justify-between";
  const sliderInner =
    "bg-(--dark-primary) flex flex-col-reverse max-w-[290px] sm:max-w-[500px] md:flex-row md:max-w-fit";
  const imgWrapper =
    "w-full aspect-458/563 md:min-h-146 md:w-146 overflow-hidden";
  const sliderTitle =
    "text-(length:--headline-four) md:text-(length:--headline-two) text-white mb-10";

  return (
    <div className="slider__container p-13">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
      >
        {productsList.map((product) => (
          <SwiperSlide key={product?.id}>
            <div className="flex justify-center">
              <div className={sliderInner}>
                <div className={sliderTextWrapper}>
                  <h2 className={sliderTitle}>
                    The furniture brand for the future, with timeless designs
                  </h2>
                  <Link
                    to={frontMainRoutes.pages.ProductsPage.navigationPath}
                    className="medium-gray-btn w-fit"
                  >
                    View collection
                  </Link>
                  <p className="text-(length:--body-large) text-white max-md:hidden">
                    {product?.description}
                  </p>
                </div>
                <div className={imgWrapper}>
                  <img
                    crossOrigin="anonymous"
                    src={
                      product?.photo
                        ? `${BASE_URL}/${product.photo}`
                        : `${BASE_URL}/images/nophoto.webp`
                    }
                    alt={product?.name}
                  />
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default Slider;
