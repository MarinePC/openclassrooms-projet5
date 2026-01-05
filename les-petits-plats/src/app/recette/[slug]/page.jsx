import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import styles from "./RecipePage.module.css";
import recipesData from "@/data/recipes.json";

/* Helper */
const normalize = (s = "") =>
  String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[-_]+/g, "-")
    .trim();

const formatQty = (it) => {
  const qty = it?.quantity;
  const unit = it?.unit;
  const out = [qty, unit].filter(Boolean).join(" ").trim();
  return out.length ? out : null;
};

/* Recettes */
export default async function RecipePage({ params }) {
  const resolvedParams = await Promise.resolve(params);

  const slugRaw = resolvedParams?.slug;
  const slug = Array.isArray(slugRaw) ? slugRaw[0] : slugRaw;

  /* Récupère */
  const recipes = Array.isArray(recipesData)
    ? recipesData
    : recipesData?.recipes ?? [];

  /* Recherche */
  const recipe = recipes.find((r) => normalize(r?.slug) === normalize(slug));
  
  /* page 404 */
  if (!recipe) notFound();

  const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
  const ustensils = Array.isArray(recipe.ustensils) ? recipe.ustensils : [];
  const steps = Array.isArray(recipe.steps) ? recipe.steps : [];

  /* Gestion appareils */
  const appliances = Array.isArray(recipe.appliances)
      ? recipe.appliances
      : recipe.appliance
        ? [recipe.appliance]
        : typeof recipe.appliances === "string"
          ? [recipe.appliances]
          : [];

  return (
    <>

{/* structure */}
      <header className={styles.recipeHeader}>
        <Link href="/" className={styles.logoWrap} aria-label="Retour à l'accueil">
          <Image
            src="/Logo/logo.png"
            alt="Les Petits Plats"
            width={207}
            height={26}
            priority
          />
        </Link>
      </header>

      <main className={styles.container}>
        <div className={styles.grid}>
          {/* image */}
          <section className={styles.media}>
            <div className={styles.imageWrap}>
              <Image
                src={`/images/${recipe.image}`}
                alt={recipe.name}
                fill
                className={styles.image}
                priority
              />
            </div>
          </section>

          {/* Contenu */}
          <section className={styles.content}>
            {/* Titre */}
            <h1 className={styles.recipeTitle}>{recipe.name}</h1>

            {/* Temps */}
            <div className={styles.sectionTitle}>Temps de préparation</div>
            <span className={styles.time}>{recipe.time}min</span>

            {/* Ingrédients */}
            <div className={styles.sectionTitle}>Ingrédients</div>
            <div className={styles.ingredientsGrid}>
              {ingredients.map((it, idx) => {
                const qty = formatQty(it);
                return (
                  <div key={idx} className={styles.ingredientItem}>
                    <div className={styles.ingName}>{it.ingredient}</div>
                    {qty && <div className={styles.ingQty}>{qty}</div>}
                  </div>
                );
              })}
            </div>

            {/* Ustensiles */}
            {ustensils.length > 0 && (
              <>
                <div className={styles.sectionTitle}>Ustensiles nécessaires</div>
                <ul className={styles.simpleList}>
                  {ustensils.map((u, idx) => (
                    <li key={idx}>{u}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Appareils */}
            {appliances.length > 0 && (
              <>
                <div className={styles.sectionTitle}>Appareils nécessaires</div>
                <ul className={styles.simpleList}>
                  {appliances.map((a, idx) => (
                    <li key={idx}>{a}</li>
                  ))}
                </ul>
              </>
            )}

            {/* Recette */}
            <div className={styles.sectionTitle}>Recette</div>
            {steps.length > 0 ? (
              <ol className={styles.steps}>
                {steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            ) : (
              recipe.description && (
                <p className={styles.recipeText}>{recipe.description}</p>
              )
            )}
          </section>
        </div>
      </main>
    </>
  );
}
