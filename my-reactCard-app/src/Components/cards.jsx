import React, { useState } from "react";

function Card({ id, imageUrl, name, info, price, removeTour }) {
  const [readMore, setReadMore] = useState(false);

  const description = readMore
    ? info
    : `${info.substring(0, 100)}...`;

  return (
    <div className="card">
      <img src={imageUrl} alt={name} className="image" />

      <div className="tour-info">
        <h3 className="tour-price">${price}</h3>
        <h2 className="tour-name">{name}</h2>

        <p>
          {description}
          <span
            className="read-more"
            onClick={() => setReadMore(!readMore)}
          >
            {readMore ? " Show Less" : " Read More"}
          </span>
        </p>
      </div>

      <button className="btn-red" onClick={() => removeTour(id)}>
        Not Interested
      </button>
    </div>
  );
}

export default Card;