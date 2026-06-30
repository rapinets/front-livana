import Icon from "@/shared/Icon";
import Logo from "@/widgets/Logo/Logo";

function Header() {
  const container =
    "p-4 flex items-center gap-x-4 bg-white rounded-b-[0.875rem]";
  const searchContainer = "flex items-center gap-x-2";
  const quickSearch = "text-(--gray-1) text-(--body-small)";
  const searchIcon =
    "text-(--blue-1) cursor-pointer hover:scale-125 transition-transform duration-300 ease-out";

  return (
    <div className={container}>
      <div>
        <Logo />
      </div>
      <div className={searchContainer}>
        <Icon id="search" width={20} height={20} className={searchIcon} />
        <span className={quickSearch}>Quick search</span>
      </div>
    </div>
  );
}

export default Header;
