import CartDetails from "@/entities/cart/ui/CartDetails";

function CartPage() {
  const cartHeader =
    "hidden md:flex flex-col gap-y-3 mb-5 after:content-[''] after:w-full after:h-px after:bg-(--border-gray)";
  const cartHeaderTitle =
    "flex items-center justify-between gap-4 text-(length:--headline-six) text-(--dark-primary) mb-3";

  return (
    <section className="bg-(--light-gray)">
      <div className="cart__container">
        <h1>Your shopping cart</h1>
        <div className={cartHeader}>
          <div className={cartHeaderTitle}>
            <span>Product</span>
            <span>Quantity</span>
            <span>Total</span>
          </div>
        </div>
        <CartDetails />
      </div>
    </section>
  );
}

export default CartPage;
