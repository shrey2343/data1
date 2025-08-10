import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Participants({ participants }) {
  const navigate = useNavigate();
  return (
    <div>
      <h2>Participants List</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Event Type</th>
          </tr>
        </thead>
        <tbody>
          {participants.map((p) => (
            <tr key={p.id}>
              <td><Link to={`/participants/${p.id}`}>{p.fullName}</Link></td>
              <td>{p.email}</td>
              <td>{p.eventType}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <br />
      <button onClick={() => navigate("/register")}>Register Another</button>
      <br />
      <Link to="/">Back to Home</Link>
    </div>
  );
}

export default Participants;