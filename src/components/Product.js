import React, { useEffect, useState } from 'react';

function Product() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true); 

    useEffect(() => {
        const fetchProducts = async () => {
            const apiUrl = "https://fakestoreapi.com/products";
            const response = await fetch(apiUrl);
            const data = await response.json();
            console.log(data); 
            setProducts(data); 
            setLoading(false); 
        };

        fetchProducts(); 
    }, []);

    if (loading) {
        return <div className="text-center">Loading...</div>; 
    }

    return (
        <div className="container">
            <h1 className="text-center">Products</h1>
            <div className="row">
                {products.map(product => (
                    <div className="col-3 mb-4" key={product.id}>
                        <div className="card">
                            <img src={product.image} className="card-img-top img-fluid" alt="Course Cover" />
                            <div className="card-body">
                                <h5 className="card-title">{product.title}</h5>
                                <p className="card-text">{product.description}</p>
                                <div className="d-flex justify-content-between align-items-center">
                                    <h5>${product.price}</h5>
                                    <button className="btn btn-primary">Buy Now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Product;