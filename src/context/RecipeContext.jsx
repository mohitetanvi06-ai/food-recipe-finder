import { createContext, useEffect, useState } from "react";
import { getCategories } from "../services/recipeApi";

export const RecipeContext = createContext();

function RecipeProvider({ children }) {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const data = await getCategories();
    setCategories(data || []);
  }

  return (
    <RecipeContext.Provider
      value={{
        categories,
      }}
    >
      {children}
    </RecipeContext.Provider>
  );
}

export default RecipeProvider;