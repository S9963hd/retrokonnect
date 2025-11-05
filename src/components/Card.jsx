import React from 'react'
import './Card.css';

const Card = ({ game }) => {
  return (
    <div className="card" role="article" aria-label={game.name}>
      <div className="card-media">
          <img src={game.image} alt={game.name} className="card-img"/>
          <div className="card-overlay">
            <div className="card-meta">
              <div className="card-title">{game.name}</div>
              <div className="card-type">{game.gametype}</div>
            </div>
            <div className="card-actions" aria-hidden="false">
              <button className="action play" aria-label={`Play ${game.name}`}>Play</button>
              <button className="action details" aria-label={`Details for ${game.name}`}>Details</button>
            </div>
          </div>
        </div>
    </div>
  )
}

export default Card;