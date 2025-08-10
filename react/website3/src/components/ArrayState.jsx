import { useState } from "react";

function ArrayState(){
const [employees, setEmployees] = useState([
    { id: 101, name: "rashmika", department: 'IT', salary: "12000" },
    { id: 102, name: "deepika", department: 'HR', salary: "15000" },
    { id: 103, name: "katappa", department: 'Finance', salary: "18000" }
]);

    return (
        <>
            <h2>Employee details</h2>
            <table border="1">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Department</th>
                        <th>Salary</th>
                    </tr>
                </thead>
                <tbody>
                    {employees.map((employee) => (
                        <tr key={employee.id}>
                            <td>{employee.id}</td>
                            <td>{employee.name}</td>
                            <td>{employee.department}</td>
                            <td>{employee.salary}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </>
    );
}

export default ArrayState;
// const [tasks,setTasks]=useState([])
// const[taskInput,setTaskInput]=useState("")


// const addTask =()=>{
//     setTasks([...tasks,taskInput])
//     setTaskInput("");
// }


// const deleteTask =(deleteindex)=>{

//     const updateTask=[...tasks];
//     updateTask.splice(deleteindex,1);

//     setTasks(updateTask);

// }



// return(
//     <>
//     <h2>Task list</h2>
//     <input type ="text" placeholder="Enter task"  value={taskInput} onChange={(e)=>setTaskInput(e.target.value)}></input>
//     <button onClick={addTask} >Add task</button>

//     <ul>
//         {
//             tasks.map((tasks,index)=>(<li key={index}>{tasks} {""} <button onClick={()=>deleteTask(index)}>delete</button></li>))
//         }
//     </ul>
//     </>

// )



