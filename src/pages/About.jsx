import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import {
  FaSearch,
  FaHeart,
  FaUtensils,
  FaVideo,
  FaGlobe,
  FaLeaf,
} from "react-icons/fa";

function About() {
  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section className="bg-success text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">About Food Recipe Finder</h1>
          <p className="lead mt-3">
            Discover delicious recipes, explore cuisines from around the world,
            and make cooking simple, enjoyable, and inspiring.
          </p>
        </div>
      </section>

      {/* About */}
      <div className="container py-5">

        <div className="row align-items-center">

          <div className="col-lg-6">
            <img
              src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800"
              className="img-fluid rounded shadow"
              alt="Food"
            />
          </div>

          <div className="col-lg-6">

            <h2 className="fw-bold text-success mb-3">
              Explore Amazing Recipes
            </h2>

            <p>
              Food Recipe Finder is designed for food lovers who enjoy
              discovering new dishes and cooking delicious meals. The platform
              provides a simple and intuitive way to search recipes, browse
              categories, and learn cooking techniques from recipes collected
              from around the world.
            </p>

            <p>
              Whether you're preparing a quick breakfast, a healthy lunch,
              a family dinner, or a festive dessert, Food Recipe Finder helps
              you find the perfect recipe in seconds.
            </p>

          </div>

        </div>

      </div>

      {/* Features */}

      <section className="container py-4">

        <h2 className="text-center fw-bold mb-5 text-success">
          What You Can Do
        </h2>

        <div className="row g-4">

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaSearch size={45} className="text-success mx-auto mb-3" />

              <h5>Search Recipes</h5>

              <p>
                Search recipes instantly by entering the recipe name.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaUtensils size={45} className="text-success mx-auto mb-3" />

              <h5>Browse Categories</h5>

              <p>
                Explore recipes from categories like Seafood, Dessert,
                Vegetarian, Chicken, Pasta, and more.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaLeaf size={45} className="text-success mx-auto mb-3" />

              <h5>View Ingredients</h5>

              <p>
                Get complete ingredient lists and preparation details for every
                recipe.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaVideo size={45} className="text-success mx-auto mb-3" />

              <h5>Watch Video Tutorials</h5>

              <p>
                Learn recipes easily with cooking videos available for selected
                dishes.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaHeart size={45} className="text-danger mx-auto mb-3" />

              <h5>Save Favorites</h5>

              <p>
                Keep your favorite recipes in one place for quick access.
              </p>

            </div>

          </div>

          <div className="col-md-4">

            <div className="card shadow border-0 h-100 text-center p-4">

              <FaGlobe size={45} className="text-primary mx-auto mb-3" />

              <h5>Explore Global Cuisine</h5>

              <p>
                Discover recipes inspired by cuisines from different countries
                and cultures.
              </p>

            </div>

          </div>

        </div>

      </section>

      {/* Why Choose */}

      <section className="bg-light py-5">

        <div className="container">

          <h2 className="text-center fw-bold text-success mb-4">
            Why Choose Food Recipe Finder?
          </h2>

          <p className="text-center fs-5">
            Food Recipe Finder provides an easy and enjoyable way to discover
            recipes, learn cooking techniques, and explore cuisines from around
            the world. With a clean interface, detailed recipe information,
            high-quality images, and step-by-step cooking instructions, it helps
            everyone—from beginners to experienced home cooks—prepare delicious
            meals with confidence.
          </p>

        </div>

      </section>
    </>
  );
}

export default About;