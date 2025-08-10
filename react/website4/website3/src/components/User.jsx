import { useState } from "react";

const { useState } = require("react");

function User(){
    const [user,setUser]=useState({firstname:'kuch ',lastname:'bhi'})

    const updateFirstName=(e)=>{
        setUser({...user,firstname:e.target.value})
    }
    const updateLastName=(e)=>{
        setUser({...user,lastname:e.target.value})
    }
    return(
        <form>
            <input type="text" value={user.firstname} onChange={updateFirstName}></input>
            <input type="text" value={user.lastname} onChange={updateLastName}></input>

            <h2>Your firsrname is {user.firstname}</h2>
            <h2>Your lastnameis {user.lastname}</h2>
            {/* <h2>{JSON.stringify(user)}</h2> */}
        </form>
    )
}
export default User;
