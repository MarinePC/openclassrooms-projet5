import Link from "next/link";
import Image from "next/image";
import styles from "./RecipeCard.module.css";

export default function RecipeCard({
  title,
  time,
  description,
  ingredients = [],
  imageSrc,
  slug,
}) {
  return (
    <Link href={`/recette/${slug}`} className={styles.cardLink}>

      <article className={styles.card}>
        <div className={styles.thumb}>
          <Image
            className={styles.img}
            src={imageSrc}
            alt={title}
            width={380}
            height={250}
            priority={false}
          />
          <span className={styles.time}>{time}min</span>
        </div>

        <div className={styles.content}>
          <h3 className={styles.title}>{title}</h3>

          <div className={styles.inner}>
            <p className={styles.sectionLabel}>RECETTE</p>
            <p className={styles.desc}>{description}</p>

            <p className={styles.sectionLabel}>INGRÉDIENTS</p>
            <ul className={styles.ingredients}>
              {ingredients.map((ing, i) => (
                <li className={styles.ingredient} key={i}>
                  <span className={styles.ingName}>{ing.ingredient}</span>
                  {(ing.quantity || ing.unit) && (
                    <span className={styles.ingQty}>
                      {ing.quantity ?? ""} {ing.unit ?? ""}
                    </span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>
    </Link>
  );
}
