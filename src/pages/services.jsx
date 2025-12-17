import React from "react";
import "./service.css";
import heroServices from "./banner.jpg";

export default function Services() {
  return (
    <main>

      {/* HERO */}
      <section
        className="services-hero"
        style={{ backgroundImage: `url(${heroServices})` }}
      >
        <div className="services-hero-overlay">
          <h1>Mon offre de services</h1>
          <p>Voici les prestations sur lesquelles je peux intervenir</p>
          <div className="blue-line"></div>
        </div>
      </section>

      {/* CARDS */}
      <div className="services-container">

        {/* UX DESIGN */}
        <div className="service-card">
          <i className="bi bi-brush icon"></i>
          <h3>UX Design</h3>
          <p>
            L'UX Design est une discipline qui consiste à concevoir des produits (sites web ,applications
             mobiles, logiciels, objets connectés,etc) en plaçant l'utilisateur au centre des préocuppations.
             L'objectif est de rendre l'experience utilisateur la plus fluide et agréable possible.
          </p>
        </div>

        {/* DEVELOPPEMENT WEB */}
        <div className="service-card">
          <i className="bi bi-code-slash icon"></i>
          <h3>Développement web</h3>
          <p>
            Le développement de sites web consiste à créer des sites internet en utilisant des languages
            de programmation(HTLM , CSS , Javascript , PHP, etc.) et des frameworks( Bootstrap, React,Angular,etc.)
          </p>
        </div>

        {/* REFERENCEMENT */}
        <div className="service-card">
          <i className="bi bi-search icon"></i>
          <h3>Référencement</h3>
          <p>
            Le Référencement naturel(SEO) est une technique qui consiste à optimiser un site web pour le faire remonter
            dans les résultats des moteurs de recherche(Google,Bing,Yahoo,etc..). L'objectif est d'attirer un maximun de visiteurs qualifiés sur le site
          </p>
        </div>

      </div>

    </main>
  );
}
