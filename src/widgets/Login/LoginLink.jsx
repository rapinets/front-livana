import { Link } from "react-router-dom";
import { frontSecondRoutes } from "@/shared/config/routes/frontRoutes";

function LoginLink() {
  const to = frontSecondRoutes.pages?.LoginPage?.navigationPath || "/login";

  const loginLink =
    "text-(--dark-primary) hover:text-(--green-1) transition-colors duration-300 ease-out";

  return (
    <Link to={to} className={loginLink}>
      Login
    </Link>
  );
}

export default LoginLink;
