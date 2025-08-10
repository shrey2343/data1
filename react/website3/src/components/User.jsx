import {  useState } from "react";

function User()
{
    const[user,setUser]=useState({firstname:'deepika',lastname:'padukone'})

const updateFirstName=(e)=>{
    setUser({...user,firstname:e.target.value})
}

const updateLastName=(e)=>{
    setUser({...user,lastname:e.target.value})
}
// return(
//     <form >
//         <input type="text" value={user.firstname} onChange={updateFirstName} />
//         <input type="text" value={user.lastname} onChange={updateLastName} />

// <h2>Your firstname is : {user.firstname}</h2>
// <h2>Your lastname is : {user.lastname}</h2>
// <h2>{JSON.stringify(user)}</h2>


//     </form>
// )
// }

return(
    <form>
        <input type="text" value={user.firstname} onChange={updateFirstName}/>
        <input type="text" value={user.lastname} onChange={updateLastName}/>
<h2>Your firstname is {user.firstname}</h2>
<h2>Your lastname is {user.lastname}</h2>
<h2>{JSON.stringify(user)}</h2>
    </form>
)
}

export default User;
    

