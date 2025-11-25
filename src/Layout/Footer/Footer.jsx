import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-overlay"></div>

      <div className="footer-container">

        {/* Left Brand Section */}
        <div className="footer-col brand-col">
          <h2 className="footer-logo">Essence Perfume</h2>
          <p className="footer-desc">
            Premium ətirlər • Uzunömürlü notlar • Unikal kompozisiya
          </p>
        </div>

        {/* Middle Links */}
        <div className="footer-col">
          <h3>Keçidlər</h3>
          <ul>
            <li><a href="#home">Ana Səhifə</a></li>
            <li><a href="#products">Məhsullar</a></li>
            <li><a href="#contact">Əlaqə</a></li>
          </ul>
        </div>

        {/* Right Contact + Socials */}
       <div className="footer-col">
  <h3>Brend Haqqında</h3>
  <p>Essence Perfume – unikal, seçilmiş notlarla hazırlanmış premium ətir kolleksiyası.</p>
  <p>Hər bir ətir unikal hissləri oyandırmaq üçün xüsusi yolla hazırlanır.</p>
</div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Essence Perfume — Bütün hüquqlar qorunur.
      </div>
    </footer>
  );
};

export default Footer;
