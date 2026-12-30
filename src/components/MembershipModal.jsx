import { useEffect, useRef } from "react";
import MembershipForm from "./MembershipForm";

export default function MembershipModal({ onClose, planName }) {
  const ref = useRef(null);
  useEffect(() => {
    ref.current.showModal();
  }, []);

  return (
    <dialog ref={ref} aria-labelledby="plan" onClose={onClose}
      onClick={event => {
        if (event.target === event.currentTarget) ref.current.close();
      }}>
      <div>
        <button className="close" aria-label="Close membership form" onClick={() => ref.current.close()}>
          <svg width="22" height="22" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M3 3l16 16M3 19 19 3" /></svg>
        </button>
        <h3 id="plan">{planName} inquiry</h3>
        <MembershipForm selectedPlan={planName} />
      </div>
    </dialog>
  );
}
