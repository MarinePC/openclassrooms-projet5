import Link from "next/link";
import Image from "next/image";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <main className={styles.page}>
      {/* logo */}
      <Link href="/" className={styles.logoWrap} aria-label="Retour à l'accueil">
        <Image
          src="/Logo/logo.png"
          alt="Les Petits Plats"
          width={207}
          height={26}
          priority
        />
      </Link>

      {/* contenu */}
      <div className={styles.content}>
        <h1 className={styles.code}>404 :(</h1>
        <p className={styles.text}>La page que vous demandez est introuvable.</p>
      </div>
    </main>
  );
}
