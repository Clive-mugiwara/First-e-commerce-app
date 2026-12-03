import React from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo.png'
import instagram_icon from '../Assets/instagram_icon.png'
import facebook_icon from '../Assets/facebook1.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'

export const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-logo">
        <img src={footer_logo} alt="" />
        <p>Zuri By Lindsay</p>
      </div>
      <ul className="footer-links">
        <li>Company</li>
        <li>Products</li>
        <li>About</li>
        <li>Contact Us</li>
      </ul>
      <div className="footer-social-icon">
        <div className="footer-icons-container">
          <a href="https://www.instagram.com/zuribylindsay?dlrf=MTIwb3k3bWMzaDN4aw%3D%3D" target="_blank" rel="noopener noreferrer">
            <img src={instagram_icon} alt="" />
          </a>
        </div>
        <div className="footer-icons-container">
          <a href="https://www.facebook.com/1148507291685133/" target="_blank" rel="noopener noreferrer">
          <img className="facebook" src={facebook_icon} alt="" />
          </a>
        </div>
        <div className="footer-icons-container">
          <a href="https://wa.me/233556340650" target="_blank" rel="noopener noreferrer">
            <img src={whatsapp_icon} alt="" />
          </a>
        </div>
      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2026 - All Rights Reserved</p>
      </div>
    </div>
  );
}
