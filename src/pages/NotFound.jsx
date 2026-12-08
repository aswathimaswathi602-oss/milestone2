import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <section className="not-found">
      <p className="eyebrow">OOPS — 404</p>
      <h1>This page took<br /><em>a little detour.</em></h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/" className="button button-dark">Back to shop</Link>
    </section>
  );
}
