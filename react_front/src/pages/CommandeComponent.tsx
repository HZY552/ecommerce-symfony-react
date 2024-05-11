import React, {useEffect, useState} from 'react';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Container from "react-bootstrap/Container";
import Button from 'react-bootstrap/Button';
import axios from "axios";
import { useNavigate } from 'react-router-dom';
import {toArray, toNumber} from "lodash";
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
    quantity: number;
}

interface Props {
    products: Product[];
}


const CommandeComponent: React.FC = () => {

    const [products, setProducts] = useState<Product[]>([]);
    const [totalPrice, setTotalPrice] = useState<Number>(0);
    const [user, setUser] = useState<String>();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (token){
            setUser(token);
        }
        const productsJSON = localStorage.getItem('selectedProducts');
        if (productsJSON) {
            const productsData: Product[] = JSON.parse(productsJSON);
            setProducts(productsData);
        }
    }, []);

    useEffect(() => {
        let price = 0;
        if (products){
            products.forEach(product => {
                price += toNumber(product.price.replace('€', '')) * product.quantity;
            });
            setTotalPrice(price);
        }
    }, [totalPrice,products]);

    const saveCommande = () =>{
        let product_ids: any[] = [];
        let products_qte: any[] = [];

        if (products){
            products.forEach(product => {
                product_ids.push(product.id)
                products_qte.push(product.quantity)
            })
        }

        if (product_ids.length > 0){
            axios.post('https://localhost:8000/api/commande/add_commande',
                {
                    product_id: product_ids,
                    products_qte: products_qte.toString()
                }, {
                    headers: {
                        Accept: 'application/json',
                        'Authorization': `Bearer ${user}`
                    }
                }).then(r => {
                    localStorage.removeItem('selectedProducts');
                    window.location.href = "/payment" + '?commande_id=' + r.data.commande_id;
            }).catch(error => {
                console.log(error);
                if (error.response && error.response.status === 401) {
                    window.location.href = "/login";
                }
            })
        }
    }

    return (
        <div>
            <h2 className="p-4 mt-2 mb-2 text-center w-100">Commandes</h2>
            <div className="w-100 d-flex flex-column justify-content-center align-items-center">
                {products?.map(product => (
                    <div className="my-3 p-3 bg-body rounded shadow-sm w-100" key={product.id}>
                        <div className="d-flex text-body-secondary pt-3 w-100">
                            <div style={{maxWidth: "220px",minWidth:"220px"}}>
                                <Card.Img variant="top"
                                          src={`https://localhost:8000/product_images/${product.image1}`}
                                          className="m-auto"
                                          style={{
                                              padding: '10px',
                                              maxHeight: '200px',
                                              margin: '0 auto',
                                              width: 'auto',
                                          }}/>
                            </div>
                            <div className="d-flex flex-column justify-content-start align-items-start gap-5 w-100">
                                <a style={{textDecoration:"none",color: "black"}} href={'/product/' + product.id}>
                                    <h4>{product.name}</h4>
                                </a>
                                <Alert variant='danger'>
                                    {product.price}
                                </Alert>
                                <p className="pb-3 mb-0 small lh-sm border-bottom w-100"><strong
                                    className="d-block text-gray-dark">Qte : {product.quantity}</strong></p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="d-flex flex-column justify-content-end align-content-end p-4">
                <div className="d-flex flex-row justify-content-end align-content-end p-4">
                    <p className="fs-4">Total TTC : <strong className="text-danger">{String(totalPrice)}</strong> € </p>
                </div>
                <Button variant="primary" onClick={saveCommande}>Save and passe to payment</Button>
            </div>
        </div>

    );
};

export default CommandeComponent;