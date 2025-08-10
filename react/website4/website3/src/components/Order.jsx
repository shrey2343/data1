import { useNavigate } from "react-router-dom";


function Order(){




    const navigate =useNavigate();



    return(
        <>
        <h1>Order confirm</h1>
        <button onClick={()=>navigate(-1)}> Go back</button>
        <button onClick={()=>navigate('about')}>About</button>
        </>
    )
}


export default Order;