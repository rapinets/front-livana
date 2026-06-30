import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import { BASE_URL } from "@/shared/config/apiUrls";

function ProductCard({ product }) {
  const productFigure =
    "w-[17.5rem] h-[28rem] overflow-hidden aspect-[304/448] bg-(--border-dark)";
  const productItem =
    "cursor-pointer transition-transform duration-300 hover:scale-105";

  return (
    <li className={productItem}>
      <a
        href={frontMainRoutes.pages.ProductPage.navigationPath(
          product?._id ?? product?.id,
        )}
        className="flex justify-center w-full"
      >
        <div className="flex flex-col gap-y-6">
          <figure className={productFigure}>
            <img
              crossOrigin="anonymous"
              src={
                product?.photo
                  ? `${BASE_URL}/${product.photo}`
                  : `${BASE_URL}/images/nophoto.webp`
              }
              alt={product?.name}
            />
          </figure>
          <div className="self-start">
            <h4 className="text-(--headline-four) mb-2">{product?.name}</h4>
            <span className="text-(--body-large)">{product?.price}</span>
          </div>
        </div>
      </a>
    </li>
  );
}

export default ProductCard;
