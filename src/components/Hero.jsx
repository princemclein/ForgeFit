import { useState } from "react";
import "../Css/Hero.css";
import athlete from "../assets/hero-img.jpg";
import strength from "../assets/facilities/strength.jpg";
import gym from "../assets/about-img.jpg";
import Arrow from "./Arrow";

const photos = [
  [athlete, "Athlete training with dumbbells"],
  [strength, "Strength training floor"],
  [gym, "Boxing bags and training ring"],
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [photo, description] = photos[index];
  function changePhoto(step) {
    setIndex((index + step + photos.length) % photos.length);
  }

  return (
    <section id="hero" aria-label="ForgeFit gym">
      <img className="hero-photo" key={photo} src={photo} alt={description} fetchPriority="high" />
      <div className="hero-copy">
        <h1>Train hard.<br /><em>Rise stronger.</em></h1>
        <p>Expert coaching, premium equipment, and a community that pushes you further in Olongapo City.</p>
        <div className="actions">
          <a className="btn" href="#memberships">Join now <Arrow /></a>
          <a className="btn outline" href="#facilities">View facilities</a>
        </div>
      </div>
      <div className="hero-bottom">
        <a href="#about" className="scroll" aria-label="Scroll to explore ForgeFit"><Arrow /> Scroll to explore</a>
        <div className="gallery">
          <span aria-live="polite" aria-atomic="true">
            0{index + 1} <i style={{"--progress": (index + 1) / photos.length}} /> <b>0{photos.length}</b>
            <span className="sr-only">{description}</span>
          </span>
          <button aria-label="Previous photo" onClick={() => changePhoto(-1)}><Arrow /></button>
          <button aria-label="Next photo" onClick={() => changePhoto(1)}><Arrow /></button>
        </div>
      </div>
    </section>
  );
}
