import React from "react";
import Tast from "./Tast";

function Cards() {
  return (
    <div className="cadre">
        <Tast/>
      <h1>Popular Recipes</h1>
      <div style={{ display: "flex", justifyContent: "center" }}>
        <div className="zz">
          <div className="card">
            <img src="/pp.png" alt="Pasta" />
            <h2>Pasta</h2>
            <p>classic Italien Dish</p>
          </div>

          <div className="card">
            <img src="/bb.png" alt="Burger" />
            <h2>Burger</h2>
            <p>Juicy and flavorfull</p>
          </div>

          <div className="card">
            <img src="/ss.png" alt="Salad" />
            <h2>Salad</h2>
            <p>Healthy and fresh</p>
          </div>
        </div>
      </div>
    <p className="rights">@2026 Tasty Moments. All rights resrved.</p>
      
    </div>
  );
}

export default Cards;
