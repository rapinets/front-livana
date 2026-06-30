import { Link } from "react-router-dom";
import { BASE_URL } from "@/shared/config/apiUrls";

function BottomHero({ styles, img }) {
  const bottomHeroStyles = "flex justify-center";

  return (
    <section className={bottomHeroStyles + " " + styles}>
      <div className="flex flex-col justify-between p-18 basis-2/4">
        <div className="mb-4 md:mb-6">
          <h3 className="text-(length:--headline-three) mb-6.25">
            From a studio in London to a global brand with over 400 outlets
          </h3>
          <p className="text-[#505977]">
            When we started Avion, the idea was simple. Make high quality
            furniture affordable and available for the mass market. Handmade,
            and lovingly crafted furniture and homeware is what we live, breathe
            and design so our Chelsea boutique become the hotbed for the London
            interior design community.
          </p>
        </div>
        <Link to="/products" className="medium-light-grey-btn w-fit">
          View collection
        </Link>
      </div>
      <div className="aspect-720/603 w-180 h-150.75 overflow-hidden">
        <img
          crossOrigin="anonymous"
          src={`${BASE_URL}/images/${img}`}
          alt="Crafted furniture and homeware"
        />
      </div>
    </section>
  );
}

export default BottomHero;
