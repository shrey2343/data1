import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './components/Welcome'
import Counter1 from './components/counter1'
import HookCounter from './components/HookCounter'
import User from './components/User'
import Employee from './components/employee'
import NameList from './components/NameList'
import ArrayState from './components/ArrayState'
import UserGreeting from './components/UserGreeting'

function App() {
   
   
   return (
    <div>
      <marquee direction="up" >
      <h1>Welcome in our first react app</h1>
      </marquee>
      
      {/* <Counter1 />
      <HookCounter name="deepika" /> */}
      <UserGreeting/>
    </div>
   );
}

export default App;
