import styles from "./RecipeGrid.module.css";
import RecipeCard from "@/components/RecipeCard/RecipeCard";

export default function RecipeGrid({ recipes = [] }) {
  return (
    <section className={styles.grid}>
      {recipes.map((r) => (
        <RecipeCard
          key={r.id}
          title={r.name}
          time={r.time}
          description={r.description}
          ingredients={r.ingredients}
          imageSrc={`/images/${r.image}`}
          slug={r.slug}
        />
      ))}
    </section>
  );
}
