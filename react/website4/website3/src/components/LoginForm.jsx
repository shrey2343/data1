import { useState } from "react";


function LoginForm(){
    const[username,setUsername]=useState("")
     const[password,setPassword]=useState("")


     const handleSubmit =(e)=>{
        alert (`Username:${username} and ${password}`)
     }
     return(
        <form onSubmit={handleSubmit}>
            <label>
                Enter User name:
            </label>
            <input type="text" value={username} onChange={(e)=>setUsername(e.target.value)}></input>
            <br/>
            
            <label>
                Enter Password:
            </label>
            <input type="Password" value={password} onChange={(e)=>setPassword(e.target.value)}></input>
            <button>Submit</button>
        </form>

     )
}
export default LoginForm;