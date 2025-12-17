import React from "react";
import "./Home.css";
import aboutImage from "./john.jpg";
import heroImage from "./hero-bg.jpg";

export default function Home() {
  return (
    <main>

      {/* SECTION HERO */}
      <section 
        className="hero"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="hero-content">
          <h1>Bonjour, je suis John Doe</h1>
          <h2>Développeur web full-stack</h2>
          <button className="hero-btn">En savoir plus</button>
        </div>
      </section>

      {/* SECTION A PROPOS + COMPETENCES */}
      <div className="home-container">
        <div className="card">

          {/* A PROPOS */}
          <div className="column">
            <h2>A propos</h2>
            <div className="title-line"></div>

            <img src={aboutImage} alt="profile" className="about-img" />

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
              necessitatibus consectetur tempore perferendis nostrum, ex delectus
              recusandae impedit aut iure enim placeat? Natus, neque at?
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
              necessitatibus consectetur tempore perferendis nostrum, ex delectus
              recusandae impedit aut iure enim placeat? Natus, neque at?
            </p>

            <p>
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Optio,
              necessitatibus consectetur tempore perferendis nostrum, ex delectus
              recusandae impedit aut iure enim placeat? Natus, neque at?
            </p>
          </div>

          {/* COMPETENCES */}
          <div className="column">
            <h2>Mes compétences</h2>
            <div className="title-line"></div>

            <div className="skill">
              <span>HTML5 90%</span>
              <div className="skill-bar"><div className="level html"></div></div>
            </div>

            <div className="skill">
              <span>CSS3 80%</span>
              <div className="skill-bar"><div className="level css"></div></div>
            </div>

            <div className="skill">
              <span>JAVASCRIPT 70%</span>
              <div className="skill-bar"><div className="level js"></div></div>
            </div>

            <div className="skill">
              <span>PHP 60%</span>
              <div className="skill-bar"><div className="level php"></div></div>
            </div>

            <div className="skill">
              <span>REACT 50%</span>
              <div className="skill-bar"><div className="level react"></div></div>
            </div>
          </div>

        </div>
      </div>

    </main>
  );
}
