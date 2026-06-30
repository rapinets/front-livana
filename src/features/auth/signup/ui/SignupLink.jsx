import { Link } from "react-router-dom";
import { frontSecondRoutes } from "@/shared/config/routes/frontRoutes";

function SignupLink({ inputClassName, btnClassName }) {
  return (
    <div className="signup__wrapper">
      <input
        type="email"
        placeholder="your@email.com"
        name="email"
        disabled
        className={inputClassName}
      />
      <Link
        to={frontSecondRoutes.pages.SignupPage.navigationPath}
        className={btnClassName}
      >
        Sign Up
      </Link>
    </div>
  );
}

export default SignupLink;
