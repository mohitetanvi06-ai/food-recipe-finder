import { useContext, useState } from "react";

import Navbar from "../components/Navbar";

import CategoryCard from "../components/CategoryCard.jsx";

import RecipeCard from "../components/RecipeCard";

import { RecipeContext } from "../context/RecipeContext";
import Footer from "../components/Footer";

import { getMealsByCategory }

from "../services/recipeApi";

function Categories(){

const {categories}=useContext(RecipeContext);

const [recipes,setRecipes]=useState([]);

async function selectCategory(category){

const data=await getMealsByCategory(category);

setRecipes(data);

}

return(

<>

<Navbar/>

<div className="container my-5">

<h2>

Recipe Categories

</h2>

<div className="row">

{

categories.map(category=>(

<CategoryCard

key={category.idCategory}

category={category}

onSelect={selectCategory}

/>

))

}

</div>

<hr/>

<div className="row">

{

recipes.map(recipe=>(

<RecipeCard

key={recipe.idMeal}

recipe={recipe}

/>

))

}

</div>

</div>

</>

)

}

export default Categories;