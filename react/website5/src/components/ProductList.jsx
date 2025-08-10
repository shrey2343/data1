import { Link } from 'react-router-dom';
import { useState } from 'react';

function ProductList() {
    const [products,setProducts] = useState([
        { id: 201, name: "Laptop", price: 5000, description: "Best laptop" },
        { id: 202, name: "Mobile", price: 8000, description: "not good" }
    ]);

    const [name,setName] = useState("");
    const [price,setPrice] = useState("");
    const [description,setDescription] = useState("");
    
    const handleSubmit = (e) => {
        e.preventDefault();
        const newProduct = {
            id: products.length +1,
            name,
            price,
            description
        };
        setProducts([...products, newProduct]);
        setName("");
        setPrice("");
        setDescription("");
    };  
    return (
        <>
            <div>
                <h2>Product List</h2>
                <ul>
                        {products.map((p) => (
                            
                               <li key={p.id}>
                                    <Link to={`/product/${p.id}`}>
                                    {p.name}</Link> - {p.price}
                                    </li>
                                    
                        ))}
                    </ul>

                    <h3>Add New Product</h3>
                    <form onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Enter Name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                        />
                        <input
                            type="number"
                            placeholder="Price"
                            value={price}
                            onChange={(e) => setPrice(e.target.value)}
                            required
                        />
                        <input
                            type="text"
                            placeholder="Description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            required
                        />
                        <button type="submit">Add Product</button>
                    </form>
                </div>

            </>
    );
}

export default ProductList;
