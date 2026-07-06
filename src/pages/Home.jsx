import { useEffect, useState } from "react";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import RecipeCard from "../components/RecipeCard";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";
import Footer from "../components/Footer";

import { searchRecipes } from "../services/recipeApi";

function Home(){

const [recipes,setRecipes]=useState([]);

const [search,setSearch]=useState("Chicken");

const [loading,setLoading]=useState(false);

const [error,setError]=useState("");

useEffect(()=>{

fetchRecipes(search);

},[]);

async function fetchRecipes(query){

try{

setLoading(true);

setError("");

const data=await searchRecipes(query);

if(data){

setRecipes(data);

}

else{

setRecipes([]);

setError("No Recipes Found");

}

}

catch{

setError("Something Went Wrong");

}

finally{

setLoading(false);

}

}

return(

<>

<Navbar/>

<Hero/>

<SearchBar
search={search}
setSearch={setSearch}
/>

<div className="container">

<div className="text-center mb-4">

<button
className="btn btn-success"
onClick={()=>fetchRecipes(search)}
>

Search

</button>

</div>

{

loading?

<Loader/>

:

error?

<ErrorMessage
message={error}
/>

:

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

}

</div>

</>

)

}

export default Home;