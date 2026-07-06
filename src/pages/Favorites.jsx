import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";

import { getFavorites } from "../utils/localStorage";
import Footer from "../components/Footer";

function Favorites() {

  const favorites = getFavorites();

  return (

    <>

      <Navbar />

      <div className="container my-5">

        <h2 className="mb-4">

          ❤️ Favorite Recipes

        </h2>

        <div className="row">

          {
            favorites.length === 0 ?

            (
              <h4>No Favorites Yet</h4>
            )

            :

            (
              favorites.map((recipe) => (

                <RecipeCard
                  key={recipe.idMeal}
                  recipe={recipe}
                />

              ))
            )

          }

        </div>

      </div>

    </>

  );

}

export default Favorites;