

// function ArrayState(){
//     const[tasks,setTasks]=useState([]);
//     const[taskInput,settaskInput]=useState("")

//     const addTask=()=>{
//         setTasks([...tasks,taskInput])
//         settaskInput("");
//     }
//     const deleteTask=(deleteindex)=>{
//         const updateTask=[...tasks];
//         updateTask.splice(deleteindex,1);
//         setTasks(updateTask);
//     }

//     return(
//         <>
//         <h2>Task list</h2>
//         <input type="text" placeholder="Enter your task " value={taskInput} onChange={(e)=>settaskInput(e.target.value)}></input>
//         <button onClick={addTask}>AddTask</button>

//         <ul>
//             {
//                 tasks.map((tasks,index)=>(<li key={index}>{tasks}{"  "} <button onClick={()=>deleteTask(index)}>Delete</button></li>))
//             }
//         </ul>
//         </>
//     )
// }
// export default ArrayState



import { useState } from "react";

function ArrayState() {
  const [employees, setEmployees] = useState([
    { id: 101, name: "rashmika", department: "HR", salary: 50000 },
    { id: 102, name: "deepika", department: "HR", salary: 7000 },
    { id: 103, name: "katappa", department: "IT", salary: 80000 }
  ]);

  return (
    <div>
      <h1>Employee Details</h1>
      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Id</th>
            <th>Name</th>
            <th>Department</th>
            <th>Salary</th>
          </tr>
        </thead>
        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.salary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ArrayState;
