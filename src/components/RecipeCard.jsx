import { Link } from "react-router-dom";
import { FaHeart } from "react-icons/fa";

import {
  toggleFavorite,
  isFavorite,
} from "../utils/localStorage";

function RecipeCard({ recipe }) {

  function handleFavorite() {

    toggleFavorite(recipe);

    window.location.reload();

  }

  return (

    <div className="col-lg-4 mb-4">

      <div className="card shadow h-100">

        <img
          src={recipe.strMealThumb}
          className="card-img-top"
          alt={recipe.strMeal}
        />

        <div className="card-body">

          <h5>{recipe.strMeal}</h5>

          <p>{recipe.strCategory}</p>

          <div className="d-flex justify-content-between">

            <Link
              to={`/recipe/${recipe.idMeal}`}
              className="btn btn-success"
            >
              View
            </Link>

            <button
              className={`btn ${
                isFavorite(recipe.idMeal)
                  ? "btn-danger"
                  : "btn-outline-danger"
              }`}
              onClick={handleFavorite}
            >
              <FaHeart />
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}

export default RecipeCard;