import React, { Component, useState } from "react";
import Dashboard from "./Dashboard.jsx";
import Login from "./Login.jsx";


// function UserGreeting(){
//     const[isLodding,setIsLodding]=useState(false)


    
//   return (
//     isLodding ? (
//       <div>Loading............</div>
//     ) : (
//       <div>Please login first</div>
//     )
//   );
// }
//     // return(
//     //     isLoading &&(
//     //         <div>Loadingggg........
//     //         </div>
//     //     )
//     // );

// export default UserGreeting;


function UserGreeting() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  let message;
  if (isLoggedIn) {
    message = <div>Welcome to our website</div>;
  
  } else {
    message = <div>Please login first</div>;

  }

  return message;
}

export default UserGreeting;




// class UserGreeting extends Component {
//   constructor() {
//     super();
//     this.state = {
//       isLodding: true
//     };
//   }
//    //render(){
//     //return(
//      //   this.state.isLodding?<div>
//       //     Loading............
//      //   </div>:<div>plzz login first</div>
//    // )
//  // }

// }

//   render() {

//     // let message;
//     // if(this.state.isLoggedIn){
//     //     message=<div>Welcome to our website</div>
//     //     // return(
//     //     //     <Dashboard/>
//     //     // )
//     // }
//     // else{
//     //     message=<div>Plz login first</div>
//     //     // return(
//     //     //     <Login/>
//     //     // )
//     // }
//     // return message;
//   }



