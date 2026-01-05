import Link from "next/link";

export default function NotFound() {
  return (
    <main className="notFound">
      <h1>404</h1>
      <p>Restaurant introuvable.</p>
      <Link href="/" className="backHome">
        Retour à l’accueil
      </Link>
    </main>
  );
}
