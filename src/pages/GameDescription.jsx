import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './GameDescription.css';

const GameDescription = () => {
  const { gameId } = useParams();
  const navigate = useNavigate();
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGameDetails = async () => {
      try {
        // Using the exact API URL format you provided
        const response = await axios.get(`http://localhost:3001/game/${gameId}`);
        console.log('Game data:', response.data); // For debugging
        setGame(response.data);
      } catch (err) {
        console.error("Error fetching game details:", err);
      } finally {
        setLoading(false);
      }
    };

    if (gameId) {
      fetchGameDetails();
    }
  }, [gameId]);

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="error-container">
        <h2>Game not found</h2>
        <button onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="error-container">
        <h2>Game not found</h2>
        <button onClick={() => navigate('/')}>Return Home</button>
      </div>
    );
  }

  return (
    <div className="game-description-container">
      <div className="game-header">
        <div className="game-banner">
          <div className="game-banner" 
            style={{ 
              backgroundImage: `url("${game.image}")` 
            }}
          />
          <div className="banner-overlay">
            <div className="game-info">
              <h1>{game.name}</h1>
              <div className="game-meta">
                <span className="genre">{game.gametype}</span>
                <div className="rating">
                  <div className="stars" style={{"--rating": game.rating}}>
                    <span className="rating-value">{game.rating}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="game-content">
        <div className="main-content">
          <div className="description-section">
            <h2>About the Game</h2>
            <p>{game.description}</p>
          </div>

          {game.Feedbacks && game.Feedbacks.length > 0 && (
            <div className="feedback-section">
              <h2>Player Feedback</h2>
              <div className="feedback-list">
                {game.Feedbacks.map((feedback, index) => (
                  <div key={index} className="feedback-card">
                    <div className="feedback-header">
                      <span className="feedback-author">{feedback.user}</span>
                      <div className="feedback-rating">
                        <div className="stars" style={{"--rating": feedback.rating}}></div>
                      </div>
                    </div>
                    <p className="feedback-text">{feedback.comment}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="sidebar">
          <div className="game-actions">
            <button className="play-button" onClick={() => navigate(`/play/${game._id}`)}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Play Now
            </button>
          </div>

          <div className="game-info-card">
            <div className="info-item">
              <span className="info-label">Game Type : </span>
              <span className="info-value">{game.gametype}</span>
            </div>
            <div className="info-item">
              <div className="info-value">
              <span className="info-label">Rating : </span>
                <span className="stars" style={{"--rating": game.rating}}></span>
                <span>{game.rating} / 5</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameDescription;