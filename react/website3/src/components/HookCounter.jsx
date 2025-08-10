import { useState } from "react";



function HookCounter(){
    const[name,setName]=useState("kuch bhi")
    const change=()=>{
        setName("deepika")
    }


// function HookCounter(props)
// {
//     const[count,setCount]=useState(0)
    
// const increment=()=>{
//     setCount(prevCount=>prevCount+1)
// }
// const decrement=()=>{
//     setCount(count-1)
// }
// const reset=()=>{
//     setCount(0)
// }
// const incrementFive=()=>{
//     for(let i=0;i<5;i++){

//         setCount(prevCount=>prevCount+1)
//     }
// }
    return(
        <>
        <h1>This is hook component</h1>
        <h1>Count is {count}</h1>
        <h1>name:--{props.name}</h1>
        {/* <button onClick={increment}>increment</button>
         <button onClick={decrement}>decrement</button>
          <button onClick={reset}>reset</button>
          <button onClick={incrementFive}>five</button> */}
          <button onClick={change}>Change</button>
        </>
    )
}
export default HookCounter;