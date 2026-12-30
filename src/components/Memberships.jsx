import { useState } from "react";
import Arrow from "./Arrow";
import MembershipModal from "./MembershipModal";
import "../Css/Memberships.css";

const memberships = [
  {
    name: "Day Pass",
    price: "₱99",
    period: "/ day",
    features: ["Single-day access to one club", "Great for a quick workout"],
    button: "Get Pass",
  },
  {
    name: "1 Month (Upfront)",
    price: "₱1,199",
    period: "/ month",
    features: ["One-time payment", "No lock-in contract"],
    button: "Get Started",
  },
  {
    name: "1 Month (Autodebit)",
    price: "₱899",
    period: "/ month",
    features: ["Convenient monthly billing", "Cancel or pause anytime"],
    button: "Get Started",
  },
  {
    name: "3 Months",
    price: "₱833",
    period: "/ month",
    features: ["Total: ₱2,499", "Good value & flexibility"],
    button: "Get Started",
  },
  {
    name: "6 Months",
    price: "₱749",
    period: "/ month",
    features: ["Total: ₱4,494", "Popular mid-term option"],
    button: "Get Started",
  },
  {
    name: "12 Months",
    price: "₱699",
    period: "/ month",
    features: ["Total: ₱8,388", "Our most affordable annual plan"],
    button: "Get Started",
    featured: true,
  },
];

function Memberships() {
  const [selectedPlan, setSelectedPlan] = useState(null);
  return (
    <section id="memberships" className="block">
      <h2>Membership plans</h2>
      {memberships.map(plan => (
        <article key={plan.name}>
          <h3>{plan.name} {plan.featured && <small>Best value</small>}</h3>
          <p>{plan.features.join(" · ")}</p>
          <div><strong>{plan.price}</strong> {plan.period}</div>
          <button aria-label={`${plan.button} for ${plan.name}`} onClick={() => setSelectedPlan(plan.name)}>
            {plan.button} <Arrow />
          </button>
        </article>
      ))}
      {selectedPlan && <MembershipModal planName={selectedPlan} onClose={() => setSelectedPlan(null)} />}
    </section>
  );
}

export default Memberships;