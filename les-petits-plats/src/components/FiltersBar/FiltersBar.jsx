"use client";

import { useMemo, useState } from "react";
import styles from "./FiltersBar.module.css";
import { normalize } from "@/services/tags.js";
import Image from "next/image";

/* Tags afficher */
function Tag({ label, onRemove }) {
  return (
    <button type="button" className={styles.tag} onClick={onRemove}>
      {label}
      <span className={styles.tagX} aria-hidden="true">
        ×
      </span>
    </button>
  );
}

/* les dropdown */
function Dropdown({ label, items, onSelect }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  const filteredItems = useMemo(() => {
    const q = normalize(query);
    if (!q) return items;
    return items.filter((x) => normalize(x).includes(q));
  }, [items, query]);

  return (
    <div className={styles.ddWrap}>
      <button
        type="button"
        className={styles.ddBtn}
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        <span>{label}</span>

        {/* chevrons */}
        <span className={`${styles.chev} ${open ? styles.chevOpen : ""}`}>
          <svg width="13" height="6" viewBox="0 0 14 8" aria-hidden="true">
            <path
              d="M1 1L7 7L13 1"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </span>
      </button>

      {open && (
        <div className={styles.ddPanel}>
          <div className={styles.ddSearch}>
            <input
              className={styles.ddInput}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder=""
              aria-label={`Rechercher dans ${label}`}
            />

            {/* croix */}
            {query && (
              <button
                type="button"
                className={styles.ddClear}
                onClick={() => setQuery("")}
                aria-label="Effacer la recherche"
              >
                ×
              </button>
            )}

            {/* loupe */}
            <span className={styles.ddIcon} aria-hidden="true">
              <Image
                src="/Logo/filter-loupe.svg"
                alt=""
                width={14}
                height={14}
              />
            </span>

          </div>

          <ul className={styles.ddList}>
            {filteredItems.map((x) => (
              <li key={normalize(x)}>
                <button
                  type="button"
                  className={styles.ddItem}
                  onClick={() => {
                    onSelect(x);
                    setQuery("");
                    setOpen(false);
                  }}
                >
                  {x}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default function FiltersBar({
  availableTags,
  selected,
  onAddTag,
  onRemoveTag,
  recipesCount,
}) {
  return (
    <section className={styles.panel}>
      <div className={styles.controls}>
        <Dropdown
          label="Ingrédients"
          items={availableTags.ingredients}
          onSelect={(v) => onAddTag("ingredients", v)}
        />

        <Dropdown
          label="Appareils"
          items={availableTags.appliances}
          onSelect={(v) => onAddTag("appliances", v)}
        />

        <Dropdown
          label="Ustensiles"
          items={availableTags.ustensils}
          onSelect={(v) => onAddTag("ustensils", v)}
        />

        <div className={styles.count}>{recipesCount} recettes</div>
      </div>

      <div className={styles.tags}>
        {selected.ingredients.map((t) => (
          <Tag
            key={`ing-${normalize(t)}`}
            label={t}
            onRemove={() => onRemoveTag("ingredients", t)}
          />
        ))}
        {selected.appliances.map((t) => (
          <Tag
            key={`app-${normalize(t)}`}
            label={t}
            onRemove={() => onRemoveTag("appliances", t)}
          />
        ))}
        {selected.ustensils.map((t) => (
          <Tag
            key={`ust-${normalize(t)}`}
            label={t}
            onRemove={() => onRemoveTag("ustensils", t)}
          />
        ))}
      </div>
    </section>
  );
}
