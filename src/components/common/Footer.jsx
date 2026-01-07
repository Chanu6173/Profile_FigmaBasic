import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { linklist, socialIcons } from "../../assets/data/data";

// Map icon names to React icon components
const getIconComponent = (iconName, size = 20) => {
  const iconMap = {
    FaInstagram: <FaInstagram size={size} />,
    FaLinkedin: <FaLinkedin size={size} />,
    FaGithub: <FaGithub size={size} />,
  };
  return iconMap[iconName] || null;
};

export const Footer = () => {
  return (
    <>
      <footer className="tj-footer-area">
        <div className="container text-center">
          <div className="logo-box">
            <a href="/">
              <img src="../images/common/logo.png" alt="logo" />
            </a>
          </div>
          <div className="footer-menu">
            <nav>
              <ul>
                {linklist.map((link) => (
                  <li key={link.id}>
                    <a href={link.link}>{link.text}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          {socialIcons.length > 0 && (
            <div className="footer-social-icons">
              <ul className="ul-reset social-icons">
                {socialIcons.map((social, index) => (
                  <li key={index}>
                    <a href={social.link} target="_blank" rel="noopener noreferrer">
                      {getIconComponent(social.icon, 20)}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="copy-text">
            <p>
              &copy; 2025 All rights reserved by
              <a href="#" target="_blank">
                shaikhchanu
              </a>
            </p>
          </div>
        </div>
      </footer>
    </>
  );
};
