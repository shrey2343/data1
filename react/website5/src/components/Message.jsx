import { Component } from "react";

class Message extends Component {
    constructor(props) {
        super(props);
    }
        componentDidMount() {
            console.log("did mount called ");
        }
        componentWillUnmount() {
            console.log("unmount called ");
        }
    

    render() {
        console.log("this is render");
        return (
            <>
           <h2> This is another component</h2></>
        );
    }
}

export default Message;