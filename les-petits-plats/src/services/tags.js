
export const normalize = (s = "") =>
  String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();

/* doublons */
export function uniqueSorted(arr) {
  const seen = new Set();
  const out = [];
  for (const x of arr) {
    const key = normalize(x);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    out.push(x);
  }
  return out.sort((a, b) => normalize(a).localeCompare(normalize(b)));
}

/* recup tags */
export function extractTags(recipes) {
  const ingredients = [];
  const appliances = [];
  const ustensils = [];

  for (const r of recipes) {
    (r.ingredients ?? []).forEach((i) => ingredients.push(i.ingredient));
    if (r.appliance) appliances.push(r.appliance);
    (r.ustensils ?? []).forEach((u) => ustensils.push(u));
  }

  return {
    ingredients: uniqueSorted(ingredients),
    appliances: uniqueSorted(appliances),
    ustensils: uniqueSorted(ustensils),
  };
}

/* filtre recettes */
export function recipeMatchesSelectedTags(recipe, selected) {
  const ingSet = new Set((recipe.ingredients ?? []).map((i) => normalize(i.ingredient)));
  const app = normalize(recipe.appliance ?? "");
  const ustSet = new Set((recipe.ustensils ?? []).map(normalize));

  const okIng = selected.ingredients.every((t) => ingSet.has(normalize(t)));
  const okApp = selected.appliances.every((t) => normalize(t) === app);
  const okUst = selected.ustensils.every((t) => ustSet.has(normalize(t)));

  return okIng && okApp && okUst;
}
