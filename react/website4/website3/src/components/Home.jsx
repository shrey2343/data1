import { useNavigate } from "react-router-dom";


function Home(){
    const navigate =useNavigate();
    return(
<div>
  <h1>This is home page</h1>
  <button onClick={()=>navigate('order')}> PlaceOrder</button>
</div>
    )
}

export default Home;