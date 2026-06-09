import { assets } from "../../assets_frontend/assets";
import "./Footer.css";

export default function Footer() {
  return (
    <footer>
      <div className="footer-content">
        <div className="footer-left">
          <img src={assets.logo} alt="" />
          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Sint,
            facilis. Laborum ipsam ab iure rem porro nulla sequi voluptatibus
            fugit iste. Reiciendis, deserunt ullam. Facilis provident ea
            pariatur adipisci veniam! Officia consequuntur vero quae
            necessitatibus?
          </p>
        </div>
        <div className="footer-right">
          <div className="footer-company">
            <span>COMPANY</span>
            <ul>
              <li>Home</li>
              <li>About Us</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div className="footer-contact">
            <span>GET IN TOUCH</span>
            <ul>
              <li>+1-212-456-7890</li>
              <li>prescripto@gmail.com</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright 2026@ Prescripto - All Rights Reserved.</p>
      </div>
    </footer>
  );
}
