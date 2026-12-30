import "../Css/Facilities.css";
import cardioImg from "../assets/facilities/cardio.jpg";
import functionalImg from "../assets/facilities/functional.jpg";
import recoveryImg from "../assets/facilities/recovery.jpg";
import strengthImg from "../assets/facilities/strength.jpg";

const facilities = [
  {
    title: "Strength",
    description:
      "A fully equipped space for strength training, muscle building, and power development.",
    image: strengthImg,
  },
  {
    title: "Cardio",
    description:
      "Stay active and improve your endurance with modern cardio equipment.",
    image: cardioImg,
  },
  {
    title: "Functional",
    description:
      "An open space for functional workouts, HIIT, mobility, and bodyweight exercises.",
    image: functionalImg,
  },
  {
    title: "Recovery",
    description:
      "A comfortable space to stretch, cool down, and recover after your workout.",
    image: recoveryImg,
  },
];

function Facilities() {
  return (
    <section id="facilities" className="block">
      <h2>Training facilities</h2>
      <div className="areas">
        {facilities.map((facility) => (
          <article key={facility.title}>
            <img loading="lazy" src={facility.image} alt={facility.title} />

            <div>
              <h3>{facility.title}</h3>
              <p>{facility.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Facilities;
