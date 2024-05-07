import React, { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';
import { useProducts } from "../ProductContext";
import Card from "react-bootstrap/Card";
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
    quantity: number;  // 添加数量属性
}

function OffCanvas() {
    const [show, setShow] = useState(false);

    const { state, dispatch } = useProducts();

    const removeProduct = (id: string) => {
        dispatch({ type: "REMOVE_PRODUCT", payload: id });
    };

    const clearProduct = (id: string) => {
        dispatch({ type: "CLEAR_PRODUCT", payload: id });
    };

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            <Button variant="outline-light" onClick={handleShow} className="me-2">
                <svg xmlns="http://www.w3.org/2000/svg" width="25" height="25" fill="currentColor" className="bi bi-cart3" viewBox="0 0 16 16" style={{color:'black'}}>
                    <path d="M0 1.5A.5.5 0 0 1 .5 1H2a.5.5 0 0 1 .485.379L2.89 3H14.5a.5.5 0 0 1 .49.598l-1 5a.5.5 0 0 1-.465.401l-9.397.472L4.415 11H13a.5.5 0 0 1 0 1H4a.5.5 0 0 1-.491-.408L2.01 3.607 1.61 2H.5a.5.5 0 0 1-.5-.5M3.102 4l.84 4.479 9.144-.459L13.89 4zM5 12a2 2 0 1 0 0 4 2 2 0 0 0 0-4m7 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4m-7 1a1 1 0 1 1 0 2 1 1 0 0 1 0-2m7 0a1 1 0 1 1 0 2 1 1 0 0 1 0-2"/>
                </svg>
            </Button>
            <Offcanvas show={show} onHide={handleClose} placement="end">
                <Offcanvas.Header closeButton>
                    <Offcanvas.Title>Selected Products</Offcanvas.Title>
                </Offcanvas.Header>
                <Offcanvas.Body>
                    {state.selectedProducts.length > 0 ? (
                        state.selectedProducts.map((product: Product) => (
                            <div key={product.id}>
                                <div className="d-flex flex-row justify-content-center align-items-center">
                                    <Card.Img variant="top"
                                              src={`https://localhost:8000/product_images/${product.image1}`}
                                              style={{
                                                  padding: '10px',
                                                  maxHeight: '150px',
                                                  margin: '0 auto',
                                                  width: 'auto',
                                              }}/>
                                    <a href={'/product/' + product.id}>
                                        <h5>{product.name} x {product.quantity}</h5>
                                    </a>
                                </div>
                                <div className="d-flex justify-content-end align-content-end">
                                    <Alert variant='danger'>
                                        {product.price}
                                    </Alert>
                                </div>
                                <div className="d-flex justify-content-end align-content-end">
                                    <Button variant="primary" onClick={() => clearProduct(product.id)}>Remove
                                        Product</Button>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p>No products in cart.</p>
                    )}
                </Offcanvas.Body>
                <div>
                    <a href="/commande">
                        <Button variant="primary" className="w-100 p-3">Pay</Button>
                    </a>
                </div>
            </Offcanvas>
        </>
    );
}

export default OffCanvas;
