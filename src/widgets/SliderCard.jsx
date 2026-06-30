import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/autoplay";

import ProductCard from "@/entities/product/ui/ProductCard";
// import { useWindowSize } from "@/shared/hooks/useWindowSize";

function SliderCard({ productsList }) {
  const products = Array.isArray(productsList)
    ? productsList
    : productsList?.products || [];

  return (
    <div className="slider__container p-13">
      <Swiper
        modules={[Autoplay]}
        spaceBetween={16}
        slidesPerView="auto"
        autoplay={{
          delay: 5000,
          disableOnInteraction: false,
        }}
      >
        {products.map((product) => (
          <SwiperSlide key={product?._id ?? product?.id}>
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

export default SliderCard;
