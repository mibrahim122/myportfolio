import { Mail } from "lucide-react";
import { contactEmail, socialImgs } from "../constants";
import { FacebookIcon, GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "./BrandIcons";

/** Map the `name` used in constants.socialImgs to an icon component. */
const socialIconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  x: XIcon,
  insta: InstagramIcon,
  fb: FacebookIcon,
};

const socialLabels = {
  github: "GitHub",
  linkedin: "LinkedIn",
  x: "X (Twitter)",
  insta: "Instagram",
  fb: "Facebook",
  email: "Email",
};


/**
 * Social icon links. Only entries that have a URL are shown, so placeholder
 * accounts never render as dead icons. Email appears when `contactEmail` is set.
 */
const SocialLinks = ({ className = "" }) => {
  const links = socialImgs
    .filter((social) => social.url)
    // Put GitHub and LinkedIn first — the two links recruiters look for
    .sort((a, b) => ["github", "linkedin"].indexOf(b.name) - ["github", "linkedin"].indexOf(a.name));

  return (
    <ul className={`flex items-center gap-3 ${className}`}>
      {links.map((social) => {
        const Icon = socialIconMap[social.name];
        const label = socialLabels[social.name] ?? social.name;
        return (
          <li key={social.name}>
            <a
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="icon-btn"
              aria-label={`${label} (opens in a new tab)`}
              title={label}
            >
              {Icon ? <Icon className="size-[1.125rem]" /> : <img src={social.imgPath} alt="" className="size-5" />}
            </a>
          </li>
        );
      })}
      {contactEmail && (
        <li>
          <a href={`mailto:${contactEmail}`} className="icon-btn" aria-label="Email" title="Email">
            <Mail className="size-[1.125rem]" aria-hidden="true" />
          </a>
        </li>
      )}
    </ul>
  );
};

export default SocialLinks;
