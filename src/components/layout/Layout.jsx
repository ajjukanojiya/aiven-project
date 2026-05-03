// File: src/Frontend/Layout.jsx

import React from "react";
import Header from "../shared/Header/Header.jsx";
import Footer from "../shared/Footer/Footer.jsx";
import { Outlet } from "react-router-dom";
import "../../../public/css/style.css";
import "../../../public/css/owl.carousel.min.css";

const Layout = () => {
  return (
    <>
    <div className="wrapper-area">
      <Header />
      {/* <main id="main-content"> */}
        <Outlet />
      {/* </main> */}
      <Footer />
      </div>
    </>
  );
};

export default Layout;
