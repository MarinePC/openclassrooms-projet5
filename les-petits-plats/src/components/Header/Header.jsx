import styles from "./Header.module.css";
import SearchBar from "@/components/SearchBar/SearchBar";
import Image from "next/image";

export default function Header({ value = "", onChange }) {
  return (
    <header className={styles.header}>
      <div className={styles.overlay}>
        <Image
          src="/Logo/logo.png"
          alt="Les Petits Plats"
          width={207}
          height={25}
          className={styles.logo}
          priority
        />

        <h1 className={styles.title}>
          DÉCOUVREZ NOS RECETTES
          <br />
          DU QUOTIDIEN, SIMPLES ET DÉLICIEUSES
        </h1>

        <div className={styles.searchWrap}>
          <SearchBar value={value} onChange={onChange} debounceMs={250} />
        </div>
      </div>
    </header>
  );
}
