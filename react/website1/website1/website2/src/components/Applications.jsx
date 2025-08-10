import React from "react";
import { Link } from "react-router-dom";

function Applications({ applications }) {
  return (
    <div>
      <h2>Submitted Applications</h2>
      <table border="1">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td>
                <Link to={`/applications/${app.id}`}>{app.name}</Link>
              </td>
              <td>{app.email}</td>
              <td>{app.phone}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Applications;
