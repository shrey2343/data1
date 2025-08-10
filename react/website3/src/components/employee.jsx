import { useState } from "react";

function Employee() {
  const [employee, setEmployee] = useState({
    id: "",
    name: "",
    email: "",
    mobile: "",
    salary:""
  });

  const updateId = (e) => {
    setEmployee({ ...employee, id: e.target.value });
  };

  const updateName = (e) => {
    setEmployee({ ...employee, name: e.target.value });
  };

  const updateEmail = (e) => {
    setEmployee({ ...employee, email: e.target.value });
  };

  const updateMobile = (e) => {
    setEmployee({ ...employee, mobile: e.target.value });
  };
const updateSalary =(e) =>{
    setEmployee({...employee,salary: e.target.value});
}
  return (
    <marquee>
    <form>
      <input type="text" value={employee.id} onChange={updateId} placeholder="ID" />
      <input type="text" value={employee.name} onChange={updateName} placeholder="Name" />
      <input type="email" value={employee.email} onChange={updateEmail} placeholder="Email" />
      <input type="number" value={employee.mobile} onChange={updateMobile} placeholder="Mobile" />
      <input type="number" value={employee.salary} onChange={updateSalary} placeholder="Salary" />
   
     <table border="1" cellPadding="5">
  <thead>
    <tr>
      <th>Field</th>
      <th>Value</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Employee Id</td>
      <td>{employee.id}</td>
    </tr>
    <tr>
      <td>Employee Name</td>
      <td>{employee.name}</td>
    </tr>
    <tr>
      <td>Employee Email</td>
      <td>{employee.email}</td>
    </tr>
    <tr>
      <td>Employee Mobile</td>
      <td>{employee.mno}</td>
    </tr>
    <tr>
      <td>Full Object</td>
      <td>{JSON.stringify(employee)}</td>
    </tr>
  </tbody>
</table>
</form>
</marquee>
    
  );
}

export default Employee;
