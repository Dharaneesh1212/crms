import { BsTwitterX } from "react-icons/bs";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";
import logo from "../assets/logo.svg";
import "../styles/footer.css";

const Footer = () => {
  return (
    <main className="footer_component">
      <div className="footer_social">
        <img src={logo} alt="" />
        <p className="sub_para w-75">
          The all-in-one CRM solution for modern sales teams.
        </p>
        <div className="icon_lists">
          <FaFacebook />
          <BsTwitterX />
          <FaLinkedin />
          <FaGithub />
        </div>
      </div>
      <div className="footer_lists">
        <h4>Product</h4>
        <a href="#features">Features</a>
        <a href="#analytics">Analytics</a>
        <a href="#pricing">Pricing</a>
        <a href="#testimonial">Testimonial</a>
      </div>
      <div className="footer_lists">
        <h4>Company</h4>
        <a href="">About Us</a>
        <a href="">Careers</a>
        <a href="">Blog</a>
        <a href="">Contact</a>
      </div>
      <div className="footer_lists">
        <h4>Legal</h4>
        <a href="">Privacy Policy</a>
        <a href="">Terms & Service</a>
        <a href="">Cookie Policy</a>
        <a href="">Security</a>
      </div>
    </main>
  );
};

export default Footer;
