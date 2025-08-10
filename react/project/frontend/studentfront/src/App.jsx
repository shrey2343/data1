import { useEffect, useState } from 'react'
import axios from "axios";
import './App.css'

function App() {
  
  const API = "http://localhost:3000/student"
  const [students,setStudents] = useState([]);
  const [form,setForm] = useState({name:"",age:"",course:""});
const [editId, setEditId] = useState(null);
const [searchText, setSearchText] = useState("");
const [filtered, setFiltered] = useState([]);
  const load = async()=>{

    const res = await axios.get(API);
    setStudents(res.data);
  }

  useEffect(()=>{

    load();
  },[])

  const save = async(e)=>{

    e.preventDefault();
    if (editId) {
      await axios.put(`${API}/${editId}`, form);
      setEditId(null);
    } else {
      
      await axios.post(API,form);
      setForm({name:"",age:"",course:""})
    }
    load();
    
  }
  const remove = async(id)=>{
    await axios.delete(`${API}/${id}`);
    load();
  }
 const edit = (student)=>{
    setForm({name:student.name,age:student.age,course:student.course});
    setEditId(student.id);
  };
  const handleSearch = (e) => {
    if(searchText.trim() === "") {
      setFiltered(students);
    } else {
      const lower = searchText.toLowerCase();
      const result = students.filter(s => s.name.toLowerCase().includes(lower)||s.course.toLowerCase().includes(lower));
      
      setFiltered(result);
    }
  };
  return (
    <>
    <h1>Student Management System</h1>
    

    <form onSubmit={save}>
      <input type="text" placeholder='enter name' value={form.name} onChange={(e)=>setForm({...form,name:e.target.value})} />

      <br />
      <input type="text" placeholder='enter age' value={form.age} onChange={(e)=>setForm({...form,age:e.target.value})} />

      <br />
      <input type="text" placeholder='enter course' value={form.course} onChange={(e)=>setForm({...form,course:e.target.value})} />
<br />
<br />
      <button type='submit'>{editId ? "Update " : "Add "}</button>
    </form>

     <h1>List of Students</h1>

     <div style={{marginBottom:"20px"}}>
      <input 
        type="text" 
        placeholder='Search by name'
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
     </div>
     
     <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Age</th>
          <th>Course</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        
        {filtered.map((s)=>(
          <tr key={s.id}>
            <td>{s.name}</td>
            <td>{s.age}</td>
            <td>{s.course}</td>
            <td>
              <button onClick={()=>remove(s.id)}>Delete</button>
              <button onClick={()=>edit(s)}>Edit</button>
            </td>

            {filtered.length === 0 && (
              <td colSpan="4">No students found</td>
            )}
          </tr>
        ))}
      </tbody>
     </table>
    </>
  )
}

export default App
