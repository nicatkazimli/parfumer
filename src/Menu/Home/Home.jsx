import React from "react";
import "./Home.css";

const Home = () => {
  return (
    <section id="home" className="home-section">
      <div className="scent-overlay"></div>

      <div className="home-content">
        <h1 className="home-title">Qoxu sənin imzandır.</h1>
        <p className="home-subtitle">Təbii tərkibli, zövqlü və qalıcı ətirlər.</p>

   <button
  className="explore-btn"
  onClick={() =>
    document.getElementById("products").scrollIntoView({ behavior: "smooth" })
  }
>
  <span>Kolleksiyaya bax</span>
</button>
      </div>
    </section>
  );
};

export default Home;
