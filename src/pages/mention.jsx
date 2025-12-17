import React, { useState } from "react";
import "./mention.css";

export default function MentionsLegales() {
  const [open, setOpen] = useState(null);

  const toggle = (section) => {
    setOpen(open === section ? null : section);
  };

  return (
    <main className="mentions-page">
      <h1>Mentions légales</h1>
      <div className="underline"></div>

      <div className="mentions-wrapper">

        {/* ÉDITEUR */}
        <div className="mentions-block">
          <div className="mentions-header" onClick={() => toggle("editeur")}>
            <span>Éditeur du site</span>
            <span className={`arrow ${open === "editeur" ? "open" : ""}`}>⌃</span>
          </div>

          {open === "editeur" && (
            <div className="mentions-content">
              <p><strong>John Doe</strong></p>
              <p>📍 40 rue Laure Diebold</p>
              <p>📍 69009 Lyon, France</p>
              <p>📞 10 20 30 40 50</p>
              <p>📧 john.doe@gmail.com</p>
            </div>
          )}
        </div>

        {/* HÉBERGEUR */}
        <div className="mentions-block">
          <div className="mentions-header" onClick={() => toggle("hebergeur")}>
            <span>Hébergeur</span>
            <span className={`arrow ${open === "hebergeur" ? "open" : ""}`}>⌃</span>
          </div>

          {open === "hebergeur" && (
            <div className="mentions-content">
              <p><strong>alwaysdata</strong></p>
              <p>91 Rue du Faubourg Saint-Honoré, 75008 Paris</p>
              <a href="https://www.alwaysdata.com" target="_blank">🌐 www.alwaysdata.com</a>
            </div>
          )}
        </div>

        {/* CREDITS */}
        <div className="mentions-block">
          <div className="mentions-header" onClick={() => toggle("credits")}>
            <span>Crédits</span>
            <span className={`arrow ${open === "credits" ? "open" : ""}`}>⌃</span>
          </div>

          {open === "credits" && (
            <div className="mentions-content">
                <p><strong>Crédits</strong></p>
              <p>
                Ce site a été réalisé par John Doe, étudiant au 
                <a href="#"> Centre Européen de formation</a>.
              </p>
              <p>
                Les images utilisées sur ce site sont libres de droits et ont été obtenue sur le site 
                <a href="https://pixabay.com" target="_blank"> Pixabay</a>.
              </p>
              <p>
                La favicon de ce site a fournie par 
                <a href="#"> John Doe Icons – Freepik - Flaticon</a>.
              </p>
            </div>
          )}
        </div>

      </div>
    </main>
  );
}
