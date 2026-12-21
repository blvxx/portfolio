import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[70vh] flex-col justify-center pt-32" data-testid="not-found-page">
      <p className="eyebrow">404</p>
      <h1 className="mt-4 font-display text-5xl font-bold">Страница не найдена</h1>
      <Link to="/" className="btn-primary mt-8 w-fit" data-testid="not-found-home-link">На главную</Link>
    </section>
  );
}
