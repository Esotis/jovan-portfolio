import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { profile } from "../../data/content";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <span>© {new Date().getFullYear()} {profile.name}. Semarang, Indonesia.</span>
        <span className="foot-social">
          <a href={profile.github} aria-label="GitHub" target="_blank" rel="noopener noreferrer"><FaGithub /></a>
          <a href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noopener noreferrer"><FaLinkedin /></a>
          <a href={profile.instagram} aria-label="Instagram" target="_blank" rel="noopener noreferrer"><FaInstagram /></a>
        </span>
        <Link href="/#top">Back to top</Link>
      </div>
    </footer>
  );
}
