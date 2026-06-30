import Logo from "@/widgets/Logo/Logo";

function Footer() {
  const footer =
    "p-4 bg-white rounded-[0.875rem] flex flex-col items-center gap-4";
  const copyright = "text-(--gray-1) text-(--body-small)";

  return (
    <footer className={footer}>
      <Logo />
      <p className={copyright}>&copy; 2026 Livana All rights reserved.</p>
    </footer>
  );
}

export default Footer;
