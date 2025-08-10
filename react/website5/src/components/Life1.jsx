import { Component } from "react";
import Life2 from "./Life2";
import Life3 from "./Life3";

class Life1 extends Component{



    constructor(props) {
        super(props);
        this.state = {
            name: "Deepika"
        };
        console.log("this is constructor")
    }

    static getDerivedStateFromProps(props, state) {
        console.log("Life1 getDerivedState");
        return null;
    }
    componentDidMount() {
        console.log("Life1 componentDidMount");
    }

    render() {
        console.log("Life1 render");
        return (
            <div>
                <h1>Class Life 1</h1>
                <Life2 />
                <Life3 />
                
            </div>
        );
    }
}

export default Life1;