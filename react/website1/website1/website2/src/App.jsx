import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Register from "./components/Register";
import Participants from "./components/Participants";
import ParticipantDetails from "./components/ParticipantDetails";
import About from "./components/About";

function App() {
  const [participants, setParticipants] = useState([]);

  const addParticipant = (data) => {
    setParticipants([...participants, { id: Date.now(), ...data }]);
  };

  return (
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register addParticipant={addParticipant} />} />
        <Route path="/participants" element={<Participants participants={participants} />} />
        <Route path="/participants/:id" element={<ParticipantDetails participants={participants} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    
  );
}

export default App;