import CategoryCard from "./CategoryCard";

function CategoryList({ categories }) {
  if (!categories || categories.length === 0) {
    return <p className="text-center">No categories found.</p>;
  }

  return (
    <div className="row">
      {categories.map((category) => (
        <div className="col-md-3 mb-4" key={category.idCategory}>
          <CategoryCard category={category} />
        </div>
      ))}
    </div>
  );
}

export default CategoryList;