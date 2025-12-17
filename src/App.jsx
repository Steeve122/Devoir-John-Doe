import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Service from "./pages/services";
import Portfolio from "./pages/portfolio";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Contact from "./pages/contact";
import Mention from "./pages/mention";

function App() {
  return (
    <Router>
      <Header/>
      <>
        <Routes>

        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Service />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/mention" element={<Mention />} />
        </Routes>

        <Footer />

      </>
    </Router>
  );
}

export default App;
