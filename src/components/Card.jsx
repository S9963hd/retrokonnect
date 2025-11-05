import React from 'react'
import './Card.css';
const Card = (props) => {
  return (
    <div className="card">
      <img src={props.game.image} alt="sample" className="card-img"/>
      <h1 className="card-title">{props.game.name}</h1>
      <i className="cardType">{props.game.gametype}</i>
    </div>
  )
}
export default Card;