import { useState } from "react";
import axios from "axios";
import "./App.css";
import { useEffect } from "react";
import UserFrom from "./component/userFrom";
import PostFrom from "./component/postFrom";
import ProfileForm from "./component/ProfileForm.jsx";
import ShowUser from "./component/ShowUser.jsx";
import { Link, Route, Routes } from "react-router-dom";

function App() {
  const API = "http://localhost:3000";
  return (
    <>
      <h2>Welcome</h2>
      <nav className="flex justify-center gap-5">
        <Link to={"/getuser"}>Home</Link>
        <Link to={"/userform"}>UserFrom</Link>
        <Link to={"/postform"}>PostFrom</Link>
        <Link to={"/profileform"}>ProfileFrom</Link>
      </nav>
      <Routes>
        {/* <Route /> */}
        <Route path="/userform" element={<UserFrom />} />
        <Route path="/postform" element={<PostFrom />} />
        <Route path="/profileform" element={<ProfileForm />} />
      </Routes>

      <ShowUser />
    </>
  );
}

export default App;
