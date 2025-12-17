import React from "react";
import "./contact.css";

export default function Contact() {
  return (
    <main className="contact">
      <h1>Contact</h1>
      <p className="contact-subtitle">
        Pour me contacter en vue d’un entretien ou d’une future collaboration,
        merci de remplir le formulaire de contact.
      </p>
      <div className="title-line"></div>

      <div className="contact-container">

        {/* FORMULAIRE */}
        <div className="contact-box">
          <h2>Formulaire de contact</h2>
          <div className="line"></div>

          <form>
            <input type="text" placeholder="Votre nom" />
            <input type="email" placeholder="Votre adresse email" />
            <input type="text" placeholder="Votre numéro de téléphone" />
            <input type="text" placeholder="Sujet" />
            <textarea placeholder="Votre message"></textarea>

            <button type="submit">Envoyer</button>
          </form>
        </div>

        {/* COORDONNÉES */}
        <div className="contact-box">
          <h2>Mes coordonnées</h2>
          <div className="line"></div>

          <div className="contact-info">
            <p><strong>John Doe</strong></p>
            <p>🏠 40 rue Laure Diebold<br />69000 Lyon, France</p>
            <p>📞 10 20 30 40 50</p>
            <p>📧 john.doe@gmail.com</p>
          </div>

          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2781.952326582893!2d4.827178976534136!3d45.76341951778769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47f4ea5fb40a198d%3A0xbb0cf1aaba3a0998!2s40%20Rue%20Laure%20Diebold%2C%2069009%20Lyon!5e0!3m2!1sfr!2sfr!4v1696000000000!5m2!1sfr!2sfr"
            loading="lazy"
            className="map"
          ></iframe>
        </div>

      </div>
    </main>
  );
}
