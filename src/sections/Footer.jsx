import { ArrowUp } from "lucide-react";
import SocialLinks from "../components/SocialLinks";

const Footer = () => {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col items-center gap-6 py-10 md:flex-row md:justify-between">
        <div className="flex flex-col items-center gap-1.5 md:items-start">
          <a href="#hero" className="logo text-lg">
            M Ibrahim<span className="text-accent">.dev</span>
          </a>
          <p className="text-sm text-muted">
            © {new Date().getFullYear()} Muhammad Ibrahim. All rights reserved.
          </p>
        </div>

        <SocialLinks />

        <div className="flex items-center gap-5 text-sm text-muted">
          <p>Terms & Conditions</p>
          <a href="#hero" className="link-accent">
            Back to top
            <ArrowUp className="size-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
