import UserInfo from "@/widgets/MainLayout/ui/UserInfo";
import Logo from "@/widgets/Logo/Logo";
import SearchForm from "@/features/SearchForm/ui/SearchForm";
import MainMenu from "./MainMenu";
import { selectAuthUser } from "@/features/auth";
import { useSelector } from "react-redux";
import LoginLink from "@/widgets/Login/LoginLink";
import BurgerMenu from "./BurgerMenu";
import CloseButton from "@/widgets/CloseButton";
import { useEffect, useRef, useState } from "react";
import MobilMenu from "./MobilMenu";
import CartButton from "@/entities/cart/ui/CartButton";

function Header() {
  const user = useSelector(selectAuthUser);
  const [isOpenMenu, setIsOpenMenu] = useState(false);
  const openMenuRef = useRef(null);

  const toggleOpenMenu = () => {
    setIsOpenMenu((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (openMenuRef.current && !openMenuRef.current.contains(event.target)) {
        setIsOpenMenu(false);
      }
    };

    if (isOpenMenu) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpenMenu]);

  const headerTop =
    "py-[1.625rem] px-[1px] flex items-center justify-between gap-x-4";
  const headerActions = "flex items-center gap-x-4";
  const headerBottom =
    "block pb-5 flex flex-col items-center gap-y-0.5 justify-center before:content-[''] before:w-full before:h-[1px] before:bg-[#000] before:opacity-10 max-md:hidden";

  return (
    <div className="header__container">
      <div className={headerTop}>
        <SearchForm />
        <Logo />
        <div className={headerActions}>
          <div>
            <CartButton />
          </div>
          <div className="max-md:hidden">
            {user ? <UserInfo /> : <LoginLink />}
          </div>
          <div className="md:hidden" ref={openMenuRef} onClick={toggleOpenMenu}>
            {isOpenMenu ? <CloseButton /> : <BurgerMenu />}
          </div>
          {isOpenMenu && (
            <div ref={openMenuRef}>
              <MobilMenu onClose={() => setIsOpenMenu(false)} />
            </div>
          )}
        </div>
      </div>
      <div className={headerBottom}>
        <MainMenu />
      </div>
    </div>
  );
}

export default Header;
