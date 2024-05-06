import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";

interface Product {
    id: string;
    name: string;
    price: string;
    description: string;
    image1: string;
    image2: string;
    image3: string;
    image4: string;
    stock: string;
    marquee: string;
    category: string;
    subcategory: string;
}

interface ProductResponse {
    products: Product[];
}

const CategoryComponent = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const { category } = useParams<{ category: string }>();
    const { subcategory } = useParams<{ subcategory: string }>();

    useEffect(() => {
        axios.get<Product[]>(`https://localhost:8000/api/product/get_product_by_subcategory/${subcategory}`,{
            headers:{
                Accept: 'application/json',
            }
        })
            .then(response => {
                setProducts(response.data);
            })
            .catch(error => {
                console.error('Error fetching data: ', error);
            });
    }, [subcategory]);

    return (
        <div className="d-flex flex-column">
            <h1 className="text-center mt-5">Products in {subcategory}</h1>
            <div className="w-100 d-flex flex-row justify-content-center align-items-center flex-wrap gap-5 mt-5">
                {
                    products.map((product) => (
                        <a href={'/product/' + product.id} key={product.id}>
                            <Card style={{ width: '18rem' }}>
                                <Card.Img variant="top" src={`https://localhost:8000/product_images/${product.image1}`} style={{
                                    padding: '10px',
                                    maxHeight: '200px',
                                    margin: '0 auto',
                                    width: 'auto',
                                }}/>
                                <Card.Body>
                                    <Card.Title>{product.name}</Card.Title>
                                    <Alert variant='danger'>
                                        {product.price}
                                    </Alert>
                                    <Button variant="primary">Add to the cart</Button>
                                </Card.Body>
                            </Card>
                        </a>
                    ))
                }
            </div>
        </div>
    );
};

export default CategoryComponent;