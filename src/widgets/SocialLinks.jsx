import Icon from "@/shared/Icon";
import { Link } from "react-router-dom";

function SocialLinks() {
  const socialIcon =
    "fill-white hover:scale-110 transition-transform duration-300 ease-out";

  return (
    <ul className="flex flex-wrap md:flex-nowrap items-center gap-6">
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="linkedin" width={24} height={24} />
        </Link>
      </li>
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="facebook" width={24} height={24} />
        </Link>
      </li>
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="instagram" width={24} height={24} />
        </Link>
      </li>
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="skype" width={24} height={24} />
        </Link>
      </li>
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="twitter" width={24} height={24} />
        </Link>
      </li>
      <li className={socialIcon}>
        <Link to={"#"}>
          <Icon id="pinterest" width={24} height={24} />
        </Link>
      </li>
    </ul>
  );
}

export default SocialLinks;
