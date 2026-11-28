import React from "react";
import { footerStyles as styles } from "../assets/dummyStyle";
import logo from "../assets/logocar.png";
import {
  FaEnvelope,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaMapMarkedAlt,
  FaPhone,
  FaTwitter,
  FaYoutube
} from "react-icons/fa";
import { AlignCenter, TextAlignCenter } from "lucide-react";

const Footer = () => {
  const icons = [FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaYoutube];

  return (
    <footer className={styles.container}>

      <div className={styles.topElements}>
        <div className={styles.circle1} />
        <div className={styles.circle2} />
        <div className={styles.roadLine} />
      </div>

      <div className={styles.innerContainer}>

        <div className={styles.grid}>

          
          <div className={styles.brandSection} > 
            <div className={styles.logoContainer}>
              <img src={logo} alt="logo" />
              <span className={styles.logoText}>KARZON</span>
            </div>

            <p className={styles.description}>
              premium car rental service with the latest models and exceptional customer service. Drive your dream car today!
            </p>

            <div className={styles.socialIcons}>
              {icons.map((Icon, index) => (
                <div key={index} className={styles.socialIcon}>
                  <Icon />
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT */}
          <div className={styles.contactSection} >

            <h3 className={styles.sectionTitle}>
              Contact Us
              <span className={styles.underline} />
            </h3>

            <ul className={styles.contactList} >

              <li className={styles.contactItem}>
                <FaMapMarkedAlt className={styles.contactIcon} />
                <span>123 Drive Avenue, Ayto City, CA 90201</span>
              </li>

              <li className={styles.contactItem}>
                <FaPhone className={styles.contactIcon} />
                <span>+91 1234567891</span>
              </li>

              <li className={styles.contactItem}>
                <FaEnvelope className={styles.contactIcon} />
                <span>info@karzone.com</span>
              </li>

            </ul>

          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;