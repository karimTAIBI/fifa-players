import React from "react";
import PropTypes from "prop-types";
import { Card } from "react-bootstrap";
import "./Player.css";

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <div className="player-card-wrapper">
      <Card className="player-card">
        <div className="card-image-container">
          <Card.Img 
            variant="top" 
            src={imageUrl} 
            className="player-image"
            onError={(e) => {
              e.target.src = "https://via.placeholder.com/300x400/1e3c72/ffffff?text=Player";
            }}
          />
          <div className="jersey-number">{jerseyNumber}</div>
          <div className="card-overlay">
            <div className="overlay-content">
              <span className="view-details">View Details</span>
            </div>
          </div>
        </div>
        <Card.Body className="card-body">
          <Card.Title className="player-name">{name}</Card.Title>
          <div className="player-info">
            <div className="info-item">
              <span className="info-label">Team</span>
              <span className="info-value">{team}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Nationality</span>
              <span className="info-value">{nationality}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Age</span>
              <span className="info-value">{age} years</span>
            </div>
          </div>
        </Card.Body>
      </Card>
    </div>
  );
};

// Default Props
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: "N/A",
  imageUrl: "https://via.placeholder.com/300x400/1e3c72/ffffff?text=Player"
};

// Prop Types
Player.propTypes = {
  name: PropTypes.string.isRequired,
  team: PropTypes.string.isRequired,
  nationality: PropTypes.string.isRequired,
  jerseyNumber: PropTypes.number.isRequired,
  age: PropTypes.number.isRequired,
  imageUrl: PropTypes.string.isRequired
};

export default Player;
