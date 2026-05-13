import React from "react";

import pizzaData from "../data";

function App() {
  return (
    <div className="container">
      <Header />
      <Menu />
      <Footer />
    </div >
  );
}

function Header() {
  return (
    <header className="header">
      <h1>Fast React Pizza Co.</h1>
    </header>
  );
}

function Menu() {
  const pizzas = pizzaData;
  const havePizza = pizzas.length == 0 ? false : true;

  return (
    <div className="menu">
      <h2>Our menu</h2>

      {havePizza ? (
        < >
            <p>Authentic Italiasn cuisine. 6 creative dishes to choose from. All from our stone oven, all organic, all delicious</p>

        <ul className="pizzas">
            {/* For each doesn´t work, because inside of this ul we need another JSX, and only map can create another JSX, beacause creates a new Array! */}
            {pizzas.map((pizza) => (
              <Pizza pizzaObj={pizza} key={pizza.name} />
            ))}
        </ul>
          </ >
      ): <p>We´re working on our menu.</p> }
    </div>
  );
}

function Pizza({pizzaObj}) {

  return (
    <li className={`pizza ${pizzaObj.soldOut ? "sold-out" : ""}`}>
      <img src={pizzaObj.photoName} alt={pizzaObj.name}></img>
      <div>
        <h3>{pizzaObj.name}</h3>
        <p>{pizzaObj.ingredients}</p>
        <span>{pizzaObj.soldOut ? "SOLD OUT": pizzaObj.price}</span>
      </div>
    </li>
  );
}

function Footer() {

  const hour = new Date().getHours()
  const openHour = 10
  const closeHour = 22
  const isOpen = hour >= openHour && hour < closeHour

  // This is better when we want render complete components, not pieces.
  // if(!isOpen) {
  //   return <p className="order" style={{color: "red", fontWeight: "bold"}}>CLOSED</p>
  // }

  return (
    <footer className="footer">
      {isOpen ? (
        <Order closeHour={closeHour} openHour={openHour}/>
      ):(
        <p>We are closed</p>
      )
      
      }
    </footer>
  );
}

function Order ({closeHour,openHour}) {
  return (
    <div className="order">
          We´re open from {openHour} to {closeHour}:00. Come visit us or order online.
          <button className="btn">Order</button>
    </div>
  )
}

export default App;
