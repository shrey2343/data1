import { Link } from 'react-router-dom'; 

function StudentList() {
    const students = [
        { id: 101, name: "deepika" },
        { id: 102, name: "rashmika" },
        { id: 103, name: "katappa" }
    ];

    return (
        <div>
            <h2>Student List</h2>
            <ul>
                {students.map((student) => (
                    <li key={student.id}>
                        <Link to={`/student/${student.id}`}>
                            {student.name}  profile
                        </Link>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default StudentList;
