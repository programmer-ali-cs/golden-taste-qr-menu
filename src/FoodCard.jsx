import { useState } from "react";

function FoodCard({ food, onSelect }) {
    const [isFavorite, setIsFavorite] = useState(
        localStorage.getItem(`favorite-${food.id}`) === "true"
    );
  return (
    <div 
      className="food-card"
      onClick={() => onSelect(food)}
    >

      {food.popular && (
        <span className="popular-badge">
          Popular
        </span>
      )}

      <img 
        src={food.image}
        alt={food.name}
      />

      <div className="food-info">

        <h3>{food.name}</h3>

        <div className="rating">
          ⭐ {food.rating}
        </div>

        <p>{food.description}</p>

        <div className="food-bottom">
          <span>${food.price}</span>

          <button
            onClick={(e) => {
                e.stopPropagation();

                const newValue = !isFavorite;

                setIsFavorite(newValue);

                localStorage.setItem(
                `favorite-${food.id}`,
                newValue
                );
            }}
            >
            {isFavorite ? "❤️" : "♡"}
</button>
        </div>

      </div>

    </div>
  );
}

export default FoodCard;