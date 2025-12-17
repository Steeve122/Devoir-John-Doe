import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  const github = 'https://github.com/github-johndoe';
  const twitter = 'https://twitter.com/github-johndoe';
  const linkedin = 'https://www.linkedin.com/in/github-johndoe';

  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Colonne 1 */}
        <div className="footer-column">
          <h3>John DOE</h3>
          <p>40 rue Laure Diebold</p>
          <p>69009 Lyon , France</p>
          <p>10 20 30 40 50</p>
          <p>john.doe@gmail.com</p>

          <div className="footer-icons">
            <a href={github} target="_blank" rel="noopener noreferrer nofollow">
              <i className="bi bi-github"></i>
            </a>
            <a href={twitter} target="_blank" rel="noopener noreferrer nofollow">
              <i className="bi bi-twitter"></i>
            </a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer nofollow">
              <i className="bi bi-linkedin"></i>
            </a>
          </div>
        </div>

        {/* Colonne 2 */}
        <div className="footer-column">
          <h3>Liens utiles</h3>
          <ul>
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="./services">Services</Link></li>
            <li><Link to="/portfolio">Portfolio</Link></li>
            <li><Link to="/contact">Me contacter</Link></li>
            <li><Link to="/mention">Mentions légales</Link></li>
          </ul>
        </div>

        {/* Colonne 3 */}
        <div className="footer-column">
          <h3>Mes Dernières réalisations</h3>
          <ul>
            <li><Link to="/portfolio">Fresh Food</Link></li>
            <li><Link to="/portfolio">Restaurant Akira</Link></li>
            <li><Link to="/portfolio">Espace bien-être</Link></li>
            <li><Link to="/portfolio">SEO</Link></li>
            <li><Link to="/portfolio">Création d'une API</Link></li>
            <li><Link to="/portfolio">Maquette d'un site</Link></li>
          </ul>
        </div>

      </div>
    </footer>
  );
}
