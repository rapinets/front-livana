import Logo from "@/widgets/Logo/Logo";

function Header() {
  const logo =
    "flex justify-center mb-[2.5rem] sm:mt-[2.5rem] mt-[1.25rem] md:mt-[3.75rem] lg:mt-[4.375rem]";

  return (
    <div className="header__container">
      <div className={logo}>
        <Logo />
      </div>
    </div>
  );
}

export default Header;
