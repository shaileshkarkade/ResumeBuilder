import React from "react";
import Card from "../Components/cards";

function Tours({ tours, removeTour }) {
  return (
    <div className="container">
      <h1 className="title">Explore Tours</h1>

      <div className="cards">
        {tours.map((tour) => (
          <Card
            key={tour.id}
            {...tour}
            removeTour={removeTour}
          />
        ))}
      </div>
    </div>
  );
}

export default Tours;