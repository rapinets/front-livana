import FooterMenu from "./FooterMenu";
import SignupLink from "@/features/auth/signup/ui/SignupLink";
import SocialLinks from "@/widgets/SocialLinks";

function Footer() {
  const footerBottom =
    'before:content-[""] before:w-full before:h-[1px] before:bg-(--primary) flex flex-col items-center justify-between gap-y-6 pb-6 text-white';
  const footerTop =
    "py-[3.625rem] text-white flex flex-col gap-y-6 md:flex-row items-center justify-between";

  return (
    <div className="footer__container">
      <div className={footerTop}>
        <div className="flex gap-x-4 justify-between items-center">
          <FooterMenu />
          <div className="basis-1/2 md:hidden">
            <h3 className="mb-4">Social links</h3>
            <SocialLinks />
          </div>
        </div>
        <div className="md:basis-1/2">
          <h4 className="mb-4">Join our mailing list</h4>
          <SignupLink
            inputClassName={"signup__input_dark"}
            btnClassName={"medium-white-btn"}
          />
        </div>
      </div>
      <div className={footerBottom}>
        <div className="w-full flex items-center justify-between">
          <div>
            <p className="text-(length:--body-small)">
              © 2026 Livana. All rights reserved.
            </p>
          </div>
          <div className="hidden md:block">
            <SocialLinks />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Footer;
