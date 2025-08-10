function Student({ name, marks }) {
    const result = marks >= 40 ? "Pass" : "Fail";
    return (
        <div>
            {name} has scored {marks} – {result}
        </div>
    );
}

export default Student;