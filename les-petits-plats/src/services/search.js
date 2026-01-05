
export const normalize = (s = "") =>
  String(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();

export function recipeMatchesMainQuery(recipe, query) {
  const q = normalize(query);
  if (q.length < 3) return true;

  const haystacks = [];

/* nom */
  if (recipe?.name) haystacks.push(recipe.name);

/* description */
  if (recipe?.description) haystacks.push(recipe.description);

/* ingrédient */
  if (Array.isArray(recipe?.ingredients)) {
    for (const it of recipe.ingredients) {
      if (it?.ingredient) haystacks.push(it.ingredient);
    }
  }

/* appliance */
  if (recipe?.appliance) haystacks.push(recipe.appliance);

/* ustensiles */
  if (Array.isArray(recipe?.ustensils)) {
    for (const u of recipe.ustensils) haystacks.push(u);
  }

/* match */
  return haystacks.some((txt) => normalize(txt).includes(q));
}
