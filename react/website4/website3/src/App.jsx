import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
// import NameList from './components/NameList.jsx';
// import ArrayState from './components/ArrayState.jsx';
// import UserGreeting from './components/UserGreeting.jsx';
import StudentResult from './components/StudentResult.jsx';
// import Welcome from './components/Welcome'
// // import Counter1 from './components/counter1'
// import HookCounter from './components/HookCounter'
// import User from './components/User.jsx';
import Form from './components/Forms.jsx'
import LoginForm from './components/LoginForm.jsx';
import LargeForm from './components/LargeForm.jsx';
import NavBar from './components/NavBar.jsx';
import { Route,Routes } from 'react-router-dom';
import Home from './components/Home.jsx';
import About from './components/About.jsx';
import Order from './components/Order.jsx';
import StudentList from './components/StudentList.jsx';
import StudentProfile from './components/StudentProfile.jsx';
  

function App() {
   
   
   return (
    <div>
      <h1>Welcome in our first react app</h1>
      {/* <h1>Welcome in our first react app</h1>
      <UserGreeting/> */}

      {/* <StudentResult/> */}
      {/* <Form/> */}
      {/* <LoginForm/> */}
      {/* <LargeForm/> */}
      {/* <NavBar/>*/}
      {/* <Routes>
<Route path='/' element={<Home/>}></Route>
<Route path='order' element={<Order/>}></Route>
<Route path='/order/about' element={<About/>}></Route>
<Route path='*' element={"No Page found"}></Route>
      </Routes> */}
      <Routes>

      <Route path='/' element={<StudentList/>}></Route>
      <Route path='/student/:id' element={<StudentProfile/>}></Route>
      <Route path='*' element={"No Page found"}></Route>
      </Routes>
    </div>
   );
}

export default App


