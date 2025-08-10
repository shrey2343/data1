import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Applications from "./components/Applications";
import ApplicationDetails from "./components/ApplicationDetails";

function App() {
  const [applications, setApplications] = useState([]);

  const addApplication = (appData) => {
    setApplications([...applications, { id: Date.now(), ...appData }]);
  };

  const deleteApplication = (id) => {
    setApplications(applications.filter((app) => app.id !== id));
  };

  return (
    
      <Routes>
        <Route path="/" element={<Home addApplication={addApplication} />} />
        <Route
          path="/applications"
          element={<Applications applications={applications} />}
        />
        <Route
          path="/applications/:id"
          element={
            <ApplicationDetails
              applications={applications}
              deleteApplication={deleteApplication}
            />
          }
        />
      </Routes>
    
  );
}

export default App;