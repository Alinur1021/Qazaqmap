import React from "react";
import "./index.css"; // убедись, что путь корректный

export default function Colder() {
  return (
    <section className="colder-hero">
      <div className="colder-overlay" />
      <div className="colder-content">
        <h1 className="colder-title">Әсем Жерлер</h1>
        <p className="colder-sub">
          Біздің сайт — Қазақстанның әлі кең танымал болмаған, бірақ көз тартарлық
          табиғи орындары туралы. Мұнда сіз әсем көлдер, өзендер, таулар, ормандар
          мен ауылдар жайлы мәліметтер, суреттер және мекенжайлар таба аласыз.
        </p>
        <p className="colder-note">Табиғаттың сұлулығын бірге тамашалайық!</p>
      </div>
    </section>
  );
}
