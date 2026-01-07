import { FaInstagram, FaLinkedin, FaGithub } from "react-icons/fa";
import { hero, socialIcons } from "../../assets/data/data";

// Map icon names to React icon components
const getIconComponent = (iconName, size = 20) => {
  const iconMap = {
    FaInstagram: <FaInstagram size={size} />,
    FaLinkedin: <FaLinkedin size={size} />,
    FaGithub: <FaGithub size={size} />,
  };
  return iconMap[iconName] || null;
};

export const Hero = () => {

  return (
    <>
      <section className="hero-section">
        <div className="intro_text">
          <svg viewBox="0 0 1320 300">
            <text x="50%" y="50%" textAnchor="middle">
              HI
            </text>
          </svg>
        </div>
        <div className="container">
          <div className="content flexSB">
            <div className="left w-half">
              <div className="hero-content-box">
                <span className="hero-sub-title">I am Chanu</span>
                <h1 className="hero-title">
                  Backend Developer +<br />
                  UX Designer
                </h1>

                <div className="hero-image-box d-md-none text-center">
                  <img src="assets/img/hero/me2.png" alt="" />
                </div>

                <p className="lead">I simplify complex UX, backend, and AI challenges to create powerful 🚀 , high-performance solutions that deliver seamless digital experiences.</p>
                <div className="button-box flexG">
                  <a href="#" className="btn tj-btn-secondary">
                    Download CV <i className="flaticon-download"></i>
                  </a>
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
              </div>
            </div>
            <div className="right w-half">
              <div className="hero-image-box text-center ">
                <img src="../images/common/me2.png" alt="logo" />
              </div>
            </div>
          </div>

          <div className="funfact-area grid4">
            {hero.map((item, index) => (
              <div className="funfact-item" key={index}>
                <div className="number">
                  <span>{item.text}</span>
                </div>
                <div className="text">{item.title}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};
