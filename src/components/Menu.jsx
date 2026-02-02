
import React from "react";
import "../App.css";

const Menu = () => {
  return (
    <div className="menu-container">
    
      <div className="menu-tabs">
        <span className="tab active">ALL</span>
        <span className="tab">BURGER</span>
        <span className="tab">COFFEE</span>
        <span className="tab red">FAST FOOD</span>
        <span className="tab">PIZZA</span>
        <span className="tab">SALAD</span>
      </div>

      
      <div className="menu-grid">
        <div className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c"
            alt="Bean Salad"
          />
          <h3>BEAN SALAD</h3>
          <p className="price">£20.00</p>
          <p className="desc">
            Sed vulputate vestibulum leo, sed vulputate ipsum rutrum ut.
          </p>
          <button>ORDER</button>
        </div>

        <div className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1606755962773-d324e0a13086"
            alt="Garden Salad"
          />
          <h3>GARDEN SALAD</h3>
          <p className="price">£30.00</p>
          <p className="desc">
            Aenean lorem augue, volutpat vitae pulvinar at.
          </p>
          <button className="orange">ORDER</button>
        </div>

        <div className="menu-card">
          <img
            src="https://images.unsplash.com/photo-1606755962773-d324e0a13086"
            alt="Fried Chicken Wings"
          />
          <h3>FRIED CHICKEN WINGS</h3>
          <p className="price">£6.00</p>
          <p className="desc">
            Cras suscipit magna eget turpis tristique.
          </p>
          <button>ORDER</button>
        </div>
      </div>
    </div>
  );
};

export default Menu;
