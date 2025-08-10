import React, { useState } from "react";
import Dashboard from "./Dashboard";

function UserGreeting1() {
    const [isLoadding, setIsLoadding] = useState(true);

    //     let message;
    //    if (isLoggedIn) {
    //         message = <div>Welcome in our website</div>
    //     } else {
    //         message = <div>Please login first</div>;
    //     }
    // return message;
    // return(
    //     isLoggedIn ?<div>Welcome in our website</div> : <div>Please login first</div>
    // )
    return (
        isLoadding && <div>Loading.....</div>
    );
}

export default UserGreeting1;