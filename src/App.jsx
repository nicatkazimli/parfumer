import React, { useEffect } from "react";
import "./index.css";
import Home from "./Menu/Home/Home";
import Header from "./Layout/Header/header";
import Products from "./Menu/Products/Products";
import Contact from "./Menu/Contact/Contact";
import Footer from "./Layout/Footer/Footer";

function App() {

  return (
    <>
      <Header />
      <Home />
      <Products />
      <Contact />
      <Footer />
    </>
  );
}

export default App;
