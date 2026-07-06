import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import Navbar from "../components/Navbar";

import { getRecipeDetails } from "../services/recipeApi";
import Footer from "../components/Footer";
function RecipeDetails() {

  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);

  useEffect(() => {

    loadRecipe();

  }, []);

  async function loadRecipe() {

    const data = await getRecipeDetails(id);

    setRecipe(data);

  }

  if (!recipe) return <h2>Loading...</h2>;

  return (

    <>

      <Navbar />

      <div className="container my-5">

        <div className="row">

          <div className="col-md-5">

            <img
              src={recipe.strMealThumb}
              className="img-fluid rounded shadow"
              alt={recipe.strMeal}
            />

          </div>

          <div className="col-md-7">

            <h2>{recipe.strMeal}</h2>

            <p>

              <strong>Category:</strong>

              {recipe.strCategory}

            </p>

            <p>

              <strong>Cuisine:</strong>

              {recipe.strArea}

            </p>

            <h4>Instructions</h4>

            <p>{recipe.strInstructions}</p>

            {recipe.strYoutube && (

              <a
                href={recipe.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="btn btn-danger"
              >
                ▶ Watch on YouTube
              </a>

            )}

          </div>

        </div>

      </div>

    </>

  );

}

export default RecipeDetails;