import { useNavigate } from "react-router-dom";



function Home(){
    const navigate =useNavigate();
    return(
<div style={{textAlign: "center"}}>
  <h1>Welcome to our store</h1>
  <p> Check product Details</p>
  <button style={{padding:"10px 20px", fontSize:"16px",marginTop:"10px",cursor:"pointer",border:"1px solid red",fontSize:"17px"}} onClick={()=>navigate('/products')}> View Products</button>
</div>
    )
}

export default Home;