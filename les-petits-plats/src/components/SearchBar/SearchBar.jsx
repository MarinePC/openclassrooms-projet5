"use client";

import { useEffect, useState } from "react";
import styles from "./SearchBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass } from "@fortawesome/free-solid-svg-icons";

export default function SearchBar({
  value = "",
  onChange,
  debounceMs = 250,
}) {
  const [localValue, setLocalValue] = useState(value);

  /* synchronisation */
  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    if (!onChange) return;
    const t = setTimeout(() => onChange(localValue), debounceMs);
    return () => clearTimeout(t);
  }, [localValue, onChange, debounceMs]);

  return (
    <form className={styles.form} onSubmit={(e) => e.preventDefault()}>
      <input
        className={styles.input}
        type="text"
        placeholder="Rechercher une recette, un ingrédient, ..."
        aria-label="Rechercher"
        value={localValue}
        onChange={(e) => setLocalValue(e.target.value)}
      />

      <button className={styles.button} type="submit" aria-label="Rechercher">
        <FontAwesomeIcon icon={faMagnifyingGlass} />
      </button>
    </form>
  );
}
