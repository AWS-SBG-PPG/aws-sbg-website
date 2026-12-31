import awsLogo from "../../kit/logos/aws-on-light.svg";
import { SITE } from "../data/site.js";

export default function Brand({ href = "/", onClick }) {
  return (
    <a className="nav-mark" href={href} onClick={onClick}
      aria-label={`${SITE.groupName} at ${SITE.collegeName} home`}>
      <img className="aws-logo" src={awsLogo} alt="AWS" width="642" height="384" />
      <img className="bgl-logo" src="/aws-bgl.png" alt="AWS BGL" width="1200" height="1200" />
      <img className="college-logo" src={SITE.collegeLogo} alt="" width="256" height="242" />
      <span className="nav-name">
        {SITE.collegeName}
        <span>Student Builder Group</span>
      </span>
    </a>
  );
}
