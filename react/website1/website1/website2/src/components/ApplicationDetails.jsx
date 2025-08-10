import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function ApplicationDetails({ applications, deleteApplication }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const application = applications.find((app) => app.id === Number(id));

  if (!application) return <div>Application not found.</div>;

  const handleDelete = () => {
    deleteApplication(application.id);
    navigate("/applications");
  };

  return (
    <div>
      <h2>Application Details</h2>
      <ul>
        {Object.entries(application).map(([key, value]) => (
          <li key={key}>
            <strong>{key}:</strong> {value}
          </li>
        ))}
      </ul>
      <button onClick={handleDelete}>Delete</button>
    </div>
  );
}

export default ApplicationDetails;
