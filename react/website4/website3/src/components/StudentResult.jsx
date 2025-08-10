// import React from "react";

// function StudentResult(props){
//     const {name,marks}=props;
//     return(
//         <h2>
//             {name} has scored {marks}-{marks>=40 ? "Pass":"Fail"}
//         </h2>
//     )
// }
// export default StudentResult;



import React, { useState } from "react";
import "./StudentResult.css"; 

function StudentResult() {
  const [name, setName] = useState("");
  const [marks, setMarks] = useState("");
  const [result, setResult] = useState("");

  const handleSubmit = () => {
    const numericMarks = parseInt(marks);

    // if (!name || isNaN(numericMarks)) {
    //   setResult("Please enter valid name and numeric marks.");
    //   return;
    // }

    const status = numericMarks >= 40 ? "Pass" : "Fail";
    setResult(`${name} has scored ${numericMarks} - ${status}`);
  };

  return (
    <div className="result-container"> 
      <h2>Student Result Checker</h2>
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <br />
      <input
        type="number"
        placeholder="Enter marks"
        value={marks}
        onChange={(e) => setMarks(e.target.value)}
      />
      <br />
      <button onClick={handleSubmit}>Show Result</button>
      <h3>{result}</h3>
    </div>
  );
}

export default StudentResult;
