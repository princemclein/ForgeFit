import "../Css/Footer.css";
import logo from "../assets/logo.png";

export default function Footer() {
  return (
    <footer>
      <a href="#hero"><img src={logo} alt="ForgeFit home" /></a>
      <div>
        <a href="#about">About</a>
        <a href="#memberships">Memberships</a>
        <a href="#facilities">Facilities</a>
        <a href="#contact">Contact</a>
      </div>
      <small>© {new Date().getFullYear()} ForgeFit</small>
    </footer>
  );
}
