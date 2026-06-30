import { useState } from "react";
import Loader from "@/shared/Loader/Loader";
import { useSelector } from "react-redux";
import {
  useGetCartDetailsQuery,
  useUpdateCartItemAmountMutation,
} from "../api/cartApi";
import { selectAccessToken } from "@/features/auth/api/authSlice";
import { BASE_URL } from "@/shared/config/apiUrls";

function CartDetails() {
  const [checkoutMessage, setCheckoutMessage] = useState("");
  const accessToken = useSelector(selectAccessToken);
  const {
    data: cartDetails,
    isLoading,
    isError,
    error,
  } = useGetCartDetailsQuery(undefined, { skip: !accessToken });
  const [updateCartItemAmount, { isLoading: isUpdating }] =
    useUpdateCartItemAmountMutation();

  const products = cartDetails?.data?.products || [];
  if (!accessToken) {
    return (
      <div className="error__container">
        <h1 className="text-red-500 text-lg mt-2">
          Please sign in to view your cart.
        </h1>
      </div>
    );
  }

  const errorMsg = "text-red-500 text-lg mt-2";
  const figure =
    "w-[8.3125rem] h-[10.375rem] overflow-hidden aspect-[133/166] bg-(--border-dark)";
  const title =
    "text-(length:--headline-five) md:text-(length:--headline-four)";

  const handleQuantityChange = async (item, delta) => {
    const nextAmount = (item.amount ?? 1) + delta;
    if (nextAmount < 1) return;

    try {
      await updateCartItemAmount({
        productId: item.details._id,
        amount: nextAmount,
      }).unwrap();
    } catch (error) {
      console.error("Failed to update cart quantity", error);
    }
  };

  if (isLoading) {
    return <Loader />;
  }

  if (isError) {
    console.error("Products fetch error", error);
    const serverMessage =
      error?.data?.message || error?.status || JSON.stringify(error);
    return (
      <div className="error__container">
        <h1 className={errorMsg}>Error loading products</h1>
        <pre className="text-sm mt-2">{String(serverMessage)}</pre>
      </div>
    );
  }

  const listWrapper =
    "flex flex-col gap-y-[2rem] after:content-[''] after:w-full after:h-px after:bg-(--border-gray) mb-5";

  return (
    <>
      <div className={listWrapper}>
        <ul>
          {products.map((item) => (
            <li key={item.details._id}>
              <div className="flex flex-col md:flex-row items-start md:items-center md:justify-between gap-y-4 md:gap-x-6 p-4">
                <div className="flex items-center gap-x-6">
                  <figure className={figure}>
                    <img
                      crossOrigin="anonymous"
                      src={
                        item.details.photo
                          ? `${BASE_URL}/${item.details.photo}`
                          : `${BASE_URL}/images/nophoto.webp`
                      }
                      alt={item.details.name}
                    />
                  </figure>
                  <div className="flex flex-col gap-y-1 justify-center">
                    <h4 className={title}>{item.details.name}</h4>
                    <span>${parseFloat(item.details.price).toFixed(2)}</span>
                  </div>
                </div>
                <div className="p-6 flex gap-0.5 justify-between items-center bg-white w-full md:w-30.5">
                  <button
                    type="button"
                    className="text-(--border-gray) cursor-pointer transition-transform hover:scale-125 duration-300 hover:text-(--primary) disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => handleQuantityChange(item, -1)}
                    disabled={isUpdating || (item.amount ?? 1) <= 1}
                  >
                    -
                  </button>
                  <span>{item.amount ?? 1}</span>
                  <button
                    type="button"
                    className="text-(--border-gray) cursor-pointer transition-transform hover:scale-125 duration-300 hover:text-(--primary) disabled:cursor-not-allowed disabled:opacity-50"
                    onClick={() => handleQuantityChange(item, 1)}
                    disabled={isUpdating}
                  >
                    +
                  </button>
                </div>
                <span className="text-(length:--body-large) hidden md:block">
                  ${(parseFloat(item.details.price) * item.amount).toFixed(2)}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex flex-col items-end gap-y-9 md:gap-x-6 mb-13.75 md:mb-12">
        <div className="flex flex-col items-end gap-y-1">
          <div>
            <span className="text-(length:--headline-four) text-(--primary)">
              Subtotal{" "}
            </span>
            <span className="text-(length:--headline-three) md:text-(length:--headline-four)">
              ${parseFloat(cartDetails?.data?.total).toFixed(2)}
            </span>
          </div>
          <div>
            <span className="text-(length:--body-small) text-(--primary)">
              Taxes and shipping are calculated at checkout
            </span>
          </div>
        </div>
        <div>
          <button
            type="button"
            className="medium-primary-btn"
            onClick={() => setCheckoutMessage("Proceeding to checkout...")}
          >
            Go to checkout
          </button>
          {checkoutMessage && (
            <p className="text-(--primary) text-base mt-3">{checkoutMessage}</p>
          )}
        </div>
      </div>
    </>
  );
}

export default CartDetails;
