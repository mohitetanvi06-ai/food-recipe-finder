export const getFavorites = () => {
  return JSON.parse(localStorage.getItem("favorites")) || [];
};

export const saveFavorites = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const isFavorite = (id) => {
  const favorites = getFavorites();
  return favorites.some((item) => item.idMeal === id);
};

export const toggleFavorite = (recipe) => {
  const favorites = getFavorites();

  const exists = favorites.find(
    (item) => item.idMeal === recipe.idMeal
  );

  if (exists) {
    const updated = favorites.filter(
      (item) => item.idMeal !== recipe.idMeal
    );

    saveFavorites(updated);

    return false;
  }

  favorites.push(recipe);

  saveFavorites(favorites);

  return true;
};