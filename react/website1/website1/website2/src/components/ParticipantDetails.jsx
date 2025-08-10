import React from "react";
import { useParams, Link } from "react-router-dom";

function ParticipantDetails({ participants }) {
  const { id } = useParams();
  const participant = participants.find((p) => p.id === Number(id));

  if (!participant) return <div>Participant not found.</div>;

  return (
    <div>
      <h2>Participant Details</h2>
      <ul>
        {Object.entries(participant).map(([key, value]) => (
          <li key={key}><strong>{key}:</strong> {value}</li>
        ))}
      </ul>
      <br />
      <Link to="/participants">Back to Participants</Link> | {" "}
      <Link to="/">Home</Link>
    </div>
  );
}

export default ParticipantDetails;