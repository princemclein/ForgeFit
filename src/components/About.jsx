import "../Css/About.css";
import gym from "../assets/about-img.jpg";
import Arrow from "./Arrow";

export default function About() {
  return (
    <section id="about" className="block">
      <img src={gym} loading="lazy" alt="Heavy bags alongside the boxing ring" />
      <div>
        <h2>Inside ForgeFit</h2>
        <p>From your first set to your next personal best, our trainers can help you learn the equipment, refine your technique, and build a routine you can stick to.</p>
        <p>Train alongside beginners and experienced athletes who share the same floor and cheer each other on.</p>
        <dl>
          <div><dt>500+</dt><dd>Members</dd></div>
          <div><dt>15+</dt><dd>Trainers</dd></div>
          <div><dt>4</dt><dd>Training areas</dd></div>
        </dl>
        <a href="#memberships">View memberships <Arrow /></a>
      </div>
    </section>
  );
}
