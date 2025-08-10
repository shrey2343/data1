import { Component } from "react";

class Life2 extends Component{



    constructor(props) {
        super(props);
        this.state = {
            name: "Deepika"
        };
        console.log("this is constructor")
    }

    static getDerivedStateFromProps(props, state) {
        console.log("Life2 getDerivedState");
        return null;
    }
    componentDidMount() {
        console.log("Life2 componentDidMount");
    }

    render() {
        console.log("Life2 render");
        return (
            <div>
                <h1>Class Life 2</h1>

            </div>
        );
    }
}

export default Life2;