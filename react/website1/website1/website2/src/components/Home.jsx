import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();
  return (
    <div>
      <h1>Welcome to the Event Registration Portal</h1>
      <p>Please register to participate in the upcoming event!</p>
      <nav>
        <Link to="/register">Go to Registration</Link> | {" "}
        <Link to="/participants">View Participants</Link> | {" "}
        <Link to="/about">About Event</Link>
      </nav>
      <br />
      <button onClick={() => navigate("/register")}>Start Registration</button>
    </div>
  );
}

export default Home;