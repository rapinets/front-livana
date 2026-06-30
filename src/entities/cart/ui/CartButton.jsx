import { frontMainRoutes } from "@/shared/config/routes/frontRoutes";
import { Link } from "react-router-dom";
import Icon from "@/shared/Icon";

function CartButton() {
  const cartButton = "cursor-pointer";
  const cartIcon = "hover:scale-125 transition-transform duration-300 ease-out";

  return (
    <Link
      to={frontMainRoutes.pages.CartPage.navigationPath}
      className={cartButton}
    >
      <Icon id="cart" width={16} height={16} className={cartIcon} />
    </Link>
  );
}

export default CartButton;
