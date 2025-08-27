import React from "react";
import "./Footer.css";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaMoneyBillWave,
  FaHeadset,
  FaStore,
  FaTruck,
  FaWhatsapp
} from "react-icons/fa";
import { HiOutlineMail, HiOutlineLocationMarker } from "react-icons/hi";
import { BsTelephone } from "react-icons/bs";

export default function Footer() {
  return (
    <>
      <footer className="footer-container">
        


        {/* Main Footer */}
        <div className="footer-main">

                    <div className="footer-section information">
  <div className="footericon">
              <a href="https://web.facebook.com/NishatLinen?_rdc=1&_rdr#"><FaFacebookF className="facebook" /></a>
              <a href="https://www.instagram.com/nishatlinen/"><FaInstagram className="instagram" /></a>
              <a href="https://www.youtube.com/c/NishatLinenofficial"><FaYoutube className="youtube" /></a>

</div>
          </div>

          
          <div className="footer-section contact-us">
            <h4>Contact Us</h4>
            <p><HiOutlineLocationMarker /> Hayatabad</p>
            <p><HiOutlineMail /> neez@.com</p>
            <p><BsTelephone /> +923219733749</p>
          </div>

          <div className="footer-section information">
            <h4>Information</h4>
            <p>Blogs</p>
            <p>About Us</p>
            <p>Privacy Policy</p>
          </div>


          
        </div>



       
      </footer>

  
      <a
        href="https://wa.me/923219733749"
        className="whatsapp-float"
        target="_blank"
        rel="noopener noreferrer"
      >
        <FaWhatsapp className="whatsapp-icon" />
      </a>
    </>
  );
}
