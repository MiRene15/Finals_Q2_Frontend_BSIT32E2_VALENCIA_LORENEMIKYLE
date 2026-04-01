import { Link } from "react-router-dom";

export default function NotFoundPage() {
  return (
    <section className="panel not-found-panel">
      <p className="eyebrow">404</p>
      <h2>That route is missing from the map.</h2>
      <p>The todo dashboard lives on the main route, and the project summary lives on About.</p>
      <Link className="inline-link" to="/">
        Return to tasks
      </Link>
    </section>
  );
}
