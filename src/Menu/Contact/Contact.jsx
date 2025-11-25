import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-wrapper">

        {/* LEFT SIDE */}
        <div className="contact-left">
       <h2 className="contact-title">Əlaqə</h2>
<p className="contact-subtitle">
  Əməkdaşlıq, topdan sifarişlər və ya istənilən sualınız üçün bizimlə əlaqə saxlaya bilərsiniz.
</p>

          <div className="contact-info">
            <p><strong>Email:</strong> essence.perfume@gmail.com</p>
            <p><strong>Telefon:</strong> +994 51 356 28 38</p>
          </div>

          <div className="social-links">
            <a href="#">Instagram</a>
            <a href="#">Facebook</a>
            <a href="#">TikTok</a>
          </div>

          <form
            className="contact-form"
            action="mailto:kazimlin08@gmail.com"
            method="POST"
            encType="text/plain"
          >
            <input type="text" name="name" placeholder="Adınız" required />
            <input type="email" name="email" placeholder="Soyadınız" required />
            <textarea name="message" placeholder="Mesajınız" required />
            <button type="submit">Göndər</button>
          </form>
        </div>

        <div className="contact-right">
          <iframe
            title="map"
            className="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3038.1123742991436!2d49.851796!3d40.377194!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40307dc89fc0e1af%3A0xfb65e6a85ee661eb!2sBaku!5e0!3m2!1sen!2saz!4v1700000000000"
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </section>
  );
};

export default Contact;
