import { useEffect, useState } from 'react';

function Message1() {

    const[count,setCount]=useState(0);
    useEffect(() => {
        console.log("Use effect called");
    }, []);
  return()=> {
      console.log("Unmount called");
  }
}

export default Message1;