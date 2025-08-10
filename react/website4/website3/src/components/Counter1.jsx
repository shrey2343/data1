// import { Component } from "react";

// class Counter1 extends Component{

//     constructor(){
//         super();
//         this.state={
//             count:0
//         }
//     }

//     increment(){
//         //this.state.count=this.state.count+1;

//         this.setState(prevState=>({
//             count:prevState.count+1
//         }),()=>console.log(this.state.count))
//        // console.log(this.state.count);
//     }

//     incrementFive(){
//         this.increment();
//         this.increment();
//         this.increment();
//         this.increment();
//         this.increment();
//     }

//     render(){
//         return(
//             <>
//             <h1>Welcome in counter example</h1>
//             <h1>count={this.state.count}</h1>
//             <button onClick={()=>this.incrementFive()}>Increment</button>
//             </>
//         )
//     }
// }

// export default Counter1;