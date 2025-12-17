import React from "react";
import "./portfolio.css";

export default function Portfolio() {
  return (
    <main className="portfolio-page">

      {/* TITRE */}
      <h2 className="title">Portfolio</h2>
      <p className="subtitle">Voici quelques-unes de mes réalisations.</p>
      <div className="title-line"></div>

      {/* CONTAINER */}
      <div className="portfolio-container">

        {/* CARD 1 */}
        <div className="portfolio-card">
          <img src="./fresh-food.jpg" alt="fresh food" />
          <h3>Fresh Food</h3>
          <p>Site de vente de produits frais en ligne</p>
          <button>Voir le site</button>
          <small>Site réalisé avec PHP & MySQL</small>
        </div>

        {/* CARD 2 */}
        <div className="portfolio-card">
          <img src="./restaurant-japonais.jpg" alt="restaurant akira" />
          <h3>Restaurant Akira</h3>
          <p>Site de vente de produits frais en ligne</p>
          <button>Voir le site</button>
          <small>Site réalisé avec WordPress</small>
        </div>

        {/* CARD 3 */}
        <div className="portfolio-card">
          <img src="./espace-bien-etre.jpg" alt="bien être" />
          <h3>Espace bien-être</h3>
          <p>Site de vente de produits frais en ligne</p>
          <button>Voir le site</button>
          <small>Site réalisé avec LARAVEL</small>
        </div>

        {/* CARD 4 */}
        <div className="portfolio-card">
          <img src="./seo.jpg" alt="seo" />
          <h3>SEO</h3>
          <p>Amélioration du référencement d’un site e-commerce</p>
          <button>Voir le site</button>
          <small>Utilisation des outils SEO</small>
        </div>

        {/* CARD 5 */}
        <div className="portfolio-card">
          <img src="./coder.jpg" alt="api" />
          <h3>Création d'une API</h3>
          <p>Création d'une API RESTFULL publique</p>
          <button>Voir le site</button>
          <small>PHP -SYMFONY</small>
        </div>

        {/* CARD 6 */}
        <div className="portfolio-card">
          <img src="./screens.jpg" alt="maquette site web" />
          <h3>Maquette d'un site web</h3>
          <p>Création d’un prototype d'un site</p>
          <button>Voir le site</button>
          <small>réaliser avec FIGMA</small>
        </div>

      </div>
    </main>
  );
}
