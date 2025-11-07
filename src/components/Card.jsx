import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

const Card = ({ game }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/game/${encodeURIComponent(game.name)}`);
  };

  return (
    <div className="card" onClick={handleClick}>
      <img src={game.image} alt={game.name} className="card-img"/>
      <h1 className="card-title">{game.name}</h1>
      <i className="cardType">{game.gametype}</i>
    </div>
  )
}
export default Card;