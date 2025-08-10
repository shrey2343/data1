import { Component } from "react";

class Life3 extends Component{
    constructor(props) {
        super(props);
        this.state = {
            count:0,
            color:"blue"
        };
        console.log(" constructor is called");
    }
    static getDerivedStateFromProps(props, state) {
        console.log(" life3 getDerivedState ");
        return null;
    }

shouldComponentUpdate(nextProps, nextState) {
        console.log("Life3 should");
        return true;
    }
    getSnapshotBeforeUpdate(prevProps, prevState) {
        console.log("Life3 snap");
        console.log(prevState);
        return `Previous count was: ${prevState.count}`;
    }
    componentDidUpdate(prevProps, prevState, snapshot) {
        
        console.log("did update");
    }





increment = () => {
        this.setState({count: this.state.count + 1});
    }


    render() {
        console.log("render bhi chal raha he");
        return (
            <>
                <h1>Class Life 3</h1>
                <h2>Count: {this.state.count}</h2>
                <button onClick={this.increment}>Increment</button>
            </>
        );
    }
}

export default Life3;