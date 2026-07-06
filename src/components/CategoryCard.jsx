function CategoryCard({ category, onSelect }) {
  return (
    <div className="col-md-3 mb-4">
      <div
        className="card h-100 shadow-sm"
        style={{ cursor: "pointer" }}
        onClick={() => onSelect(category.strCategory)}
      >
        <img
          src={category.strCategoryThumb}
          className="card-img-top"
          alt={category.strCategory}
        />

        <div className="card-body text-center">
          <h5>{category.strCategory}</h5>
        </div>
      </div>
    </div>
  );
}

export default CategoryCard;