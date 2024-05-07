import React, {useState, useEffect, useCallback} from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Carousel from "react-bootstrap/Carousel";
import { Image } from "react-bootstrap";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import { debounce } from 'lodash';
import { useProducts} from "../ProductContext";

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

const ProductComponent = () => {
    const [product, setProduct] = useState<Product>();
    const { product_id } = useParams<{ product_id: string }>();

    const { state, dispatch } = useProducts();

    const addProduct = useCallback((product: Product) => {
        dispatch({ type: "ADD_PRODUCT", payload: product });
    }, []);

    const removeProduct = (id: string) => {
        dispatch({ type: "REMOVE_PRODUCT", payload: id });
    };

    useEffect(() => {
        axios.get<Product>(`https://localhost:8000/api/product/get_product_by_id/${product_id}`,{
            headers:{
                Accept: 'application/json',
            }
        })
            .then(response => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(response.data.description, "text/html");

                const lists = doc.querySelectorAll('ul');
                lists.forEach(list => {
                    list.classList.add('list-group', 'list-group-flush');
                    list.querySelectorAll('li').forEach(li => {
                        li.classList.add('list-group-item');
                    });
                });

                response.data.description = doc.body.innerHTML;
                setProduct(response.data);
            })
            .catch(error => {
                console.error('Error fetching data: ', error);
            });
    }, [product_id]);

    return (
        <div className="d-flex flex-column">
            <h1 className="text-center mt-5">{product?.name}</h1>
            <div className="d-flex flex-row justify-content-center align-items-center gap-5 mt-5 w-75 m-auto">
                <Carousel slide={false} style={{maxWidth: "50%"}}>
                    <Carousel.Item>
                        <Image src={`https://localhost:8000/product_images/${product?.image1}`} className="w-100"/>
                    </Carousel.Item>
                    <Carousel.Item>
                        <Image src={`https://localhost:8000/product_images/${product?.image2}`} className="w-100"/>
                    </Carousel.Item>
                    <Carousel.Item>
                        <Image src={`https://localhost:8000/product_images/${product?.image3}`} className="w-100"/>
                    </Carousel.Item>
                    <Carousel.Item>
                        <Image src={`https://localhost:8000/product_images/${product?.image4}`} className="w-100"/>
                    </Carousel.Item>
                </Carousel>
                <div className="d-flex flex-column justify-content-center align-items-center">
                    <div dangerouslySetInnerHTML={{__html: product?.description || ""}}></div>
                    <div className="d-flex flex-row justify-content-between align-items-center w-100">
                        <Alert variant='danger'>
                            {product?.price}
                        </Alert>
                        <Button variant="primary" onClick={(e) => { product && addProduct(product); }}>Add to the cart</Button>
                    </div>
                </div>
            </div>
            <div dangerouslySetInnerHTML={{ __html : product?.description || ""}} className="w-75 m-auto p-5"></div>
        </div>
    );
}

export default ProductComponent;
