import { Component } from "react";
import Dashboard from "./Dashboard";

class UserGreeting extends Component {
    constructor(){
        super();
        this.state = {
            isLoadding: true
        };
    }

    render() {
    //     let message;
    //    if (this.state.isLoggedIn) {
    //         message = <div>Welcome in our website</div>
    //     } else {
    //         message = <div>Please login first</div>;
    //     }
        // return message;
        // return(
        //     this.state.isLoggedIn ?<div>Welcome in our website</div> : <div>Please login first</div>
        // )
        return(
            this.state.isLoadding  && <div>Loading.....</div>
        )
    }
}

export default UserGreeting;