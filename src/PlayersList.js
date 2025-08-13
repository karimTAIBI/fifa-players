import React from "react";
import Player from "./Player";
import players from "./players";
import { Container, Row, Col } from "react-bootstrap";
import "./PlayersList.css";

const PlayersList = () => {
  return (
    <div className="players-list-container">
      <Container fluid>
        <div className="players-grid">
          {players.map((player, index) => (
            <div key={index} className="player-item">
              <Player {...player} />
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
};

export default PlayersList;
