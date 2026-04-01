export default function AboutPage() {
  return (
    <section className="panel about-panel">
      <p className="eyebrow">About This Build</p>
      <h2>Frontend-only Finals Q2 implementation</h2>
      <p>
        The app is built with React, TypeScript, React Router, and react-hook-form. Global state
        lives in a `TodoContext`, and the `useTodos` hook exposes immutable CRUD actions.
      </p>
      <p>
        Bonus frontend behavior includes the five-task capacity warning, FIFO completion guidance,
        live archive countdowns for completed items, and a chain tamper banner driven by the
        backend verification endpoint.
      </p>
    </section>
  );
}
