import "../Css/Contact.css";
import { inbox, openDraft } from "./inquiry";
import Arrow from "./Arrow";

export default function Contact() {
  return (
    <section id="contact" className="block">
      <div>
        <h2>Get in touch</h2>
        <p>Questions about training or your first visit? Reach our team in Olongapo City, Philippines.</p>
        <dl>
          <dt>Opening hours</dt><dd>Monday – Saturday, 6 AM – 10 PM</dd>
          <dt>Phone</dt><dd><a href="tel:+639123456789">+63 912 345 6789</a></dd>
          <dt>Email</dt><dd><a href={`mailto:${inbox}`}>{inbox}</a></dd>
        </dl>
      </div>
      <form onSubmit={event => openDraft(event)}>
        <div className="pair">
          <label>Full name<input required pattern=".*\S.*" name="Name" autoComplete="name" /></label>
          <label>Email address<input required name="Email" type="email" pattern=".+@.+\..+" autoComplete="email" /></label>
        </div>
        <label>Subject<input name="Subject" required pattern=".*\S.*" maxLength={100} /></label>
        <label>Message<textarea onInput={event => event.target.setCustomValidity(event.target.value.trim() ? "" : "Enter a message.")} required rows="4" name="Message" maxLength={600} /></label>
        <small>Review and send the draft in your email app.</small>
        <button className="btn">Open email draft <Arrow /></button>
      </form>
    </section>
  );
}
