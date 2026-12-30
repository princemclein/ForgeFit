import { openDraft, inbox } from "./inquiry";
import Arrow from "./Arrow";

export default function MembershipForm({ selectedPlan }) {
  return (
    <form onSubmit={event => openDraft(event, selectedPlan)}>
      <label>Full name<input name="Name" required pattern=".*\S.*" autoComplete="name" /></label>
      <label>Email address<input type="email" pattern=".+@.+\..+" name="Email" required autoComplete="email" /></label>
      <div className="pair">
        <label>Phone number<input type="tel" name="Phone" required autoComplete="tel"
          pattern="(?=(?:.*[0-9]){7})[0-9 +\(\)\-]{7,25}" title="Enter a phone number with at least seven digits" /></label>
        <label>Branch (optional)
          <select name="Branch">
            <option value="">No preference</option>
            <option>Main Gym</option>
            <option>Downtown Studio</option>
            <option>North Ridge Club</option>
            <option>Riverside Fitness</option>
          </select>
        </label>
      </div>
      <label>Notes (optional)<textarea name="Notes" rows="3" maxLength={600} /></label>
      <small>Review and send your inquiry to {inbox} in your email app.</small>
      <button className="btn">Open email draft <Arrow /></button>
    </form>
  );
}
