import "./App.css";
import Header from "./Header";
import FoodCard from "./FoodCard";
import foods from "./data/foods";
import { useState } from "react";
import Navbar from "./NavBar";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";
function App() {

  
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedFood, setSelectedFood] = useState(null);
  const filteredFoods = foods.filter((food) => {
    const matchesCategory = selectedCategory === "All" || food.category === selectedCategory;
    const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  })
  return (
    <div>
      <Navbar />
      <section id="home">
        <Header />
      </section>

      <section id="menu">
      <div className="category-buttons">
        <button className={selectedCategory === "All" ? "active" : ""}
                onClick={()=>setSelectedCategory("All")}
        >All</button>
        <button className={selectedCategory === "Burgers" ? "active" : ""}
                onClick={()=>setSelectedCategory("Burgers")}
        >Burgers</button>
        <button className={selectedCategory === "Pizza" ? "active" : ""}
                onClick={()=>setSelectedCategory("Pizza")}
        >Pizza</button>
        <button className={selectedCategory === "Drinks" ? "active" : ""}
                onClick={()=>setSelectedCategory("Drinks")}
        >Drinks</button>
        
      </div>
      <div className="search-container">
        <input
          type="text"
          placeholder="Search for food..."
          value={search}
          onChange={(e)=>setSearch(e.target.value)}
        />
      </div>
      <div className="food-container">
        {filteredFoods.map((food) => (
          <FoodCard key={food.id} food={food} onSelect={ setSelectedFood} />
        ))}
      </div>
      {selectedFood && (
  <div
    className="modal-overlay"
    onClick={() => setSelectedFood(null)}
  >
    <div
      className="modal"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="close-btn"
        onClick={() => setSelectedFood(null)}
      >
        ×
      </button>

      <img
        src={selectedFood.image}
        alt={selectedFood.name}
      />

      <span className="category-badge">
        {selectedFood.category}
      </span>

      <h2>{selectedFood.name}</h2>

      <p>{selectedFood.description}</p>

      <h3>${selectedFood.price}</h3>
    </div>
  </div>
        )}
      </section>
      
      <section id="about">
        <About/>
      </section>

      <section id="contact">
        <Contact/>
      </section>
      <Footer/>
    </div>
    
  );
  
}

export default App;
