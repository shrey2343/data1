import { useState } from 'react'

import './App.css'
import { Link, Route,Routes } from 'react-router-dom';
import ProductList from './components/ProductList';
import ProductDetails from './components/ProductDetails';
import Home from './components/Home';
import Life1 from './components/Life1';
import Life2 from './components/Life2';
import Message from './components/Message';
import Message1 from './components/Message1';


export default function App() {
   
  const [message,setShowMessage] = useState(true);
   
   return (
    <div>
      <Message1 />
      {/* <h1>Welcome in our first react app</h1>
      <nav style={{display:"flex",gap:"20px",marginBottom:"20px", alignItems:"center"}}>
        <Link to="/">Home</Link>

        <Link to="/products">Products</Link>
        
      </nav>
      
      <Routes>

      <Route path='/' element={<Home/>}></Route>
      <Route path='/product/:id' element={<ProductDetails />}></Route>
      <Route path='/products' element={<ProductList />}></Route>
      
      </Routes>
       */}
      {/* <h1>Welcome guys </h1>
      <button onClick={() => setShowMessage(!message)}>
        {message ? "Hide Message" : "Show Message"}
      </button>
      {message && <Message />} */}

      {/* <Life1 /> */}
       
     
    </div>
   );
}

