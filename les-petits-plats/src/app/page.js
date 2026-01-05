"use client";

import { useMemo, useState, useCallback } from "react";

import Header from "@/components/Header/Header";
import FiltersBar from "@/components/FiltersBar/FiltersBar";
import RecipeGrid from "@/components/RecipeGrid/RecipeGrid";

import recipesData from "@/data/recipes.json";
import { extractTags, recipeMatchesSelectedTags, normalize } from "@/services/tags.js";
import { recipeMatchesMainQuery } from "@/services/search.js";

const allRecipes = Array.isArray(recipesData) ? recipesData : recipesData.recipes ?? [];

const removeSelected = (list, selectedList) => {
  const selectedSet = new Set(selectedList.map(normalize));
  return list.filter((t) => !selectedSet.has(normalize(t)));
};

export default function HomePage() {
  const [mainQuery, setMainQuery] = useState("");

  const [selected, setSelected] = useState({
    ingredients: [],
    appliances: [],
    ustensils: [],
  });

  /* filtre via SearchBar */
  const recipesAfterMainSearch = useMemo(() => {
    return allRecipes.filter((r) => recipeMatchesMainQuery(r, mainQuery));
  }, [allRecipes, mainQuery]);

  /* filtre via les tags */
  const filteredRecipes = useMemo(() => {
    return recipesAfterMainSearch.filter((r) => recipeMatchesSelectedTags(r, selected));
  }, [recipesAfterMainSearch, selected]);

  const availableTags = useMemo(() => {
    const tags = extractTags(filteredRecipes);

    return {
      ingredients: removeSelected(tags.ingredients, selected.ingredients),
      appliances: removeSelected(tags.appliances, selected.appliances),
      ustensils: removeSelected(tags.ustensils, selected.ustensils),
    };
  }, [filteredRecipes, selected]);

  const onAddTag = useCallback((type, value) => {
    setSelected((prev) => {
      if (prev[type].some((t) => normalize(t) === normalize(value))) return prev;
      return { ...prev, [type]: [...prev[type], value] };
    });
  }, []);

  const onRemoveTag = useCallback((type, value) => {
    setSelected((prev) => ({
      ...prev,
      [type]: prev[type].filter((t) => normalize(t) !== normalize(value)),
    }));
  }, []);

  return (
    <>
      <Header value={mainQuery} onChange={setMainQuery} />

      <main className="main">
        <FiltersBar
          availableTags={availableTags}
          selected={selected}
          onAddTag={onAddTag}
          onRemoveTag={onRemoveTag}
          recipesCount={filteredRecipes.length}
        />

        <RecipeGrid recipes={filteredRecipes} />
      </main>
    </>
  );
}
