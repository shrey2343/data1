import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register({ addParticipant }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    age: "",
    gender: "",
    eventType: "",
    experienceLevel: "",
    tshirtSize: "",
    specialRequirements: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (Object.values(formData).some((v) => v.trim() === "")) {
      alert("Please fill in all fields.");
      return;
    }
    addParticipant(formData);
    navigate("/participants");
  };

  return (
    <div>
      <h2>Event Registration Form</h2>
      <form onSubmit={handleSubmit}>
        <input name="fullName" placeholder="Full Name" onChange={handleChange} value={formData.fullName} /><br />
        <input name="email" placeholder="Email" onChange={handleChange} value={formData.email} /><br />
        <input name="phone" placeholder="Phone" onChange={handleChange} value={formData.phone} /><br />
        <input name="age" type="number" placeholder="Age" onChange={handleChange} value={formData.age} /><br />

        <label>Gender:</label>
        <select name="gender" onChange={handleChange} value={formData.gender}>
          <option value="">Select</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select><br />

        <label>Event Type:</label>
        <select name="eventType" onChange={handleChange} value={formData.eventType}>
          <option value="">Select</option>
          <option value="Marathon">Marathon</option>
          <option value="Hackathon">Hackathon</option>
          <option value="Workshop">Workshop</option>
        </select><br />

        <label>Experience Level:</label><br />
        <label><input type="radio" name="experienceLevel" value="Beginner" onChange={handleChange} /> Beginner</label>
        <label><input type="radio" name="experienceLevel" value="Intermediate" onChange={handleChange} /> Intermediate</label>
        <label><input type="radio" name="experienceLevel" value="Advanced" onChange={handleChange} /> Advanced</label><br />

        <label>T-shirt Size:</label>
        <select name="tshirtSize" onChange={handleChange} value={formData.tshirtSize}>
          <option value="">Select</option>
          <option value="S">S</option>
          <option value="M">M</option>
          <option value="L">L</option>
          <option value="XL">XL</option>
        </select><br />

        <textarea
          name="specialRequirements"
          placeholder="Special Requirements"
          onChange={handleChange}
          value={formData.specialRequirements}
        ></textarea><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default Register;