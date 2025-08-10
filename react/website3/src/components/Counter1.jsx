import { Component } from "react";

class Counter1 extends Component
{
    constructor() {
        super();
        this.state = {
            count: 0
        };
    }   

    increment() {
        

        this.setState(prevState=>({   
         count: prevState.count + 1
        }), () =>console.log(this.state.count));
    }   

    incrementFive() {
       this.increment();
       this.increment();
       this.increment();
       this.increment();
       this.increment();
    }

    render() {
        return (
            <>
                <h1>Welcome in Counter example</h1>
                <div>count =  {this.state.count }</div>
                <button onClick={() => this.incrementFive()}>Increment</button>

            </>
        );
    }
}
export default Counter1;