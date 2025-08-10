import { useParams } from "react-router-dom";

function StudentProfile(){


const{id}=useParams();
const students=[
    {id:101,name:"Deepika",course:"react"},
    {id:102,name:"rashmika",course:"java"},
    {id:103,name:"katappa",course:"JavaScript"}
]


const student = students.find((s)=>s.id==id)
if(!student){
    return<h1>student not found </h1>
}
    return(
        <>
        <h1>Student Profile {id}</h1>
        <p><strong>{student.id}</strong></p>
        <p><strong>{student.name}</strong></p>
        <p><strong>{student.course}</strong></p>

        </>
    )
}

export default StudentProfile;