import { Link, useParams } from "react-router-dom";

function ProductDetails(){


const{id}=useParams();
const products=[
    {id:201,name:"Laptop",price:5000,description:"Best laptop"},
    {id:202,name:"Mobile",price:8000,description:"Not good  "}
    
]

const product = products.find((p)=>p.id==id)
if(!product){
    return<h1>Product not found </h1>
}
    return(
        <>
        <h1>Product Details {id}</h1>
        <p><strong>{product.id}</strong></p>
        <p><strong>{product.name}</strong></p>
        <p><strong>{product.price}</strong></p>
        <p><strong>{product.description}</strong></p>

        <Link to="/products">Back to Products</Link>

        </>
    )
}

export default ProductDetails;