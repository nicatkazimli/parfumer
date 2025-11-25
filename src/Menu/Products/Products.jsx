import React from "react";
import { servicesData } from "../../Service/servicesData";
import "./Products.css";

const Products = () => {
  const categories = [...new Set(servicesData.map((item) => item.category))];

  return (
    <div className="products-container" id="products">
      {categories.map((category) => (
        <section key={category} className="product-section">
          <h2 className="category-title">{category}</h2>
          <div className="products-grid">
            {servicesData
              .filter((item) => item.category === category)
              .map((product) => (
                <div key={product.id} className="product-card">
                   <img src={product.img} alt={product.name} className="product-img" />
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>
                  <p className="price">{product.price}</p>
                  <a
                    href="https://wa.me/994513562838"
                    target="_blank"
                    rel="noreferrer"
                    className="order-btn"
                  >
                    <span>Sifariş et</span>
                  </a>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default Products;
