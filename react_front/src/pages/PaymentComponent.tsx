import React, { useEffect, useState } from 'react';
import Container from "react-bootstrap/Container";
import InputGroup from "react-bootstrap/InputGroup";
import Form from "react-bootstrap/Form";
import axios from "axios";
import { useLocation } from 'react-router-dom';
import Card from "react-bootstrap/Card";
import Alert from "react-bootstrap/Alert";
import {add, toNumber} from "lodash";
import Button from "react-bootstrap/Button";
import { loadStripe } from '@stripe/stripe-js';
import { useStripe, useElements, CardNumberElement, CardExpiryElement, CardCvcElement} from '@stripe/react-stripe-js';

interface User {
    email: string,
    roles: any[],
    firstName: string,
    lastName: string,
    phone: string,
    address: string
}

interface Commande {
    id : string,
    user_id : {
        id : string,
        lastname : string,
        firstname : string,
        email : string,
        phone : string,
        address : string
    },
    data_created : {
        date : string,
        timezone_type : string,
        timezone : string
    },
    list_product : Product[],
    products_qte : string,
}

interface Product {
    id: string,
    name: string,
    price: string,
    subcategory : string,
    marque : string,
    image1 : string,
}

function useQuery() {
    const location = useLocation();
    return new URLSearchParams(location.search);
}

const PaymentComponent: React.FC = () => {
    const stripe = useStripe();
    const elements = useElements();
    const [user, setUser] = useState<User | null>(null);
    const [city, setCity] = useState("");
    const [phone, setPhone] = useState("");
    const [address, setAddress] = useState("");
    const [code_postal, setCode_postal] = useState("");
    const [commande, setCommande] = useState<Commande | null>(null);
    const [product_qte , setProduct_qte ] = useState<number[] | null>(null);
    const [totalPrice,setTotalPrice] = useState<Number>(0);
    const [show, setShow] = useState(false);
    const [errorMessage,seterrorMessage] = useState("");

    const query = useQuery();
    const commandeId = query.get('commande_id');

    useEffect(() => {
        axios.get('https://localhost:8000/api/user/check/bytoken', {
            headers: {
                Accept: "application/json",
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(
            response => {
                const userData = response.data;
                setUser(userData);
                setPhone(userData.phone || "");
                setAddress(userData.address || "");
            }
        ).catch(
            error => {
                setShow(true);
                seterrorMessage(error.toString());
            }
        );

        axios.get('https://localhost:8000/api/get_commande/' + commandeId,{
            headers :{
                Accept: 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(response => {
            setCommande(response.data);
            if (commande){
                const productsQteArr = commande.products_qte.split(',').map(Number);
                setProduct_qte(productsQteArr);

                if (product_qte && product_qte?.length === commande.list_product.length){
                    let p = 0;
                    commande.list_product.forEach((product,index)=>{
                        p += toNumber(product.price) * toNumber(product_qte[index]);
                    })
                    setTotalPrice(p);
                }
            }
        }).catch(error => {
            setShow(true);
            seterrorMessage(error.toString());
        })
    }, [commande,totalPrice]);

    const handlePay = async (event: { preventDefault: () => void; }) => {
        if (!phone) {
            setShow(true);
            seterrorMessage("Phone number is missing!");
            return;
        }
        if (!city) {
            setShow(true);
            seterrorMessage("City is missing!");
            return;
        }
        if (!code_postal) {
            setShow(true);
            seterrorMessage("Postal code is missing!");
            return;
        }
        if (!address) {
            setShow(true);
            seterrorMessage("Address is missing!");
            return;
        }

        event.preventDefault();

        if (!stripe || !elements) {
            return;
        }

        const cardNumberElement = elements.getElement(CardNumberElement);
        const cardExpiryElement = elements.getElement(CardExpiryElement);
        const cardCvcElement = elements.getElement(CardCvcElement);

        if (cardNumberElement && cardExpiryElement && cardCvcElement) {
            if (user){
                const { error, paymentMethod } = await stripe.createPaymentMethod({
                    type: 'card',
                    card: cardNumberElement,
                    billing_details: {
                        address : {
                            city : city,
                            country : "FR",
                            line1 : address,
                            postal_code : code_postal,
                        },
                        name: user?.firstName + user?.lastName,
                        email : user.email,
                        phone : user.phone,
                    }
                });

                if (error) {
                    setShow(true);
                    seterrorMessage(error.toString());
                } else {
                    await axios.post('https://localhost:8000/api/payment/create-payment-intent', {
                        paymentMethodId: paymentMethod?.id,
                        city : city,
                        country : "FR",
                        line1 : address,
                        postal_code : code_postal,
                        phone : phone,
                        commande_id: commande?.id,
                    }, {
                        headers: {
                            Accept: 'application/json',
                            'Authorization': `Bearer ${localStorage.getItem('token')}`
                        }
                    }).then(response => {
                        if (response.data.success){
                            window.location.href = "/payment/success?paymentIntentId=" + response.data.paymentIntentId;
                        }
                    }).catch(error => {
                        setShow(true);
                        seterrorMessage(error.toString());
                        console.log(paymentMethod)
                    })
                }
            }else{
                setShow(true);
                seterrorMessage("Some card information is missing");
            }
        } else {
            setShow(true);
            seterrorMessage("Some card information is missing");
        }
    }

    return (
        <div className="d-flex flex-row justify-content-center align-items-center gap-2 p-4">
            <Container className="p-5 m-auto" style={{maxWidth: '30%',maxHeight:'93vh',overflowY: 'auto'}}>
                {commande?.list_product.map((product,index) => (
                    <div className="d-flex flex-column align-items-start justify-content-around gap-2" key={product.id}>
                        <Card.Img variant="top"
                                  src={`https://localhost:8000/product_images/${product.image1}`}
                                  style={{
                                      padding: '10px',
                                      maxHeight: '200px',
                                      width: 'auto',
                                  }}/>
                        <div className="d-flex flex-column justify-content-start align-items-start gap-3">
                            <Card.Title className='p-2'>{product.name} x <span style={{color:'red'}}>{product_qte && product_qte[index]}</span></Card.Title>
                            <Alert variant='danger'>
                                {product.price}
                            </Alert>
                        </div>
                    </div>
                ))}
            </Container>
            <Container className="p-5 m-auto">
                <h1>Payment</h1>
                <p className="lead">Total Price : <span style={{color: 'red'}}>{totalPrice.toString()} €</span></p>
                <InputGroup className="mt-5">
                    <InputGroup.Text id="basic-addon1">Email</InputGroup.Text>
                    <Form.Control
                        type="email"
                        value={user ? user.email : ""}
                        disabled={true}
                    />
                </InputGroup>
                <div className="d-flex justify-content-center align-items-center flex-row gap-3">
                    <InputGroup className="mt-5">
                        <InputGroup.Text id="basic-addon1">Last Name</InputGroup.Text>
                        <Form.Control
                            type="text"
                            value={user ? user.lastName : ""}
                            disabled={true}
                        />
                    </InputGroup>
                    <InputGroup className="mt-5">
                        <InputGroup.Text id="basic-addon1">First Name</InputGroup.Text>
                        <Form.Control
                            type="text"
                            value={user ? user.firstName : ""}
                            disabled={true}
                        />
                    </InputGroup>
                </div>
                <InputGroup className="mt-5">
                    <InputGroup.Text id="basic-addon1">Phone</InputGroup.Text>
                    <Form.Control
                        type="text"
                        value={phone}
                        onChange={e => setPhone(e.target.value)}
                    />
                </InputGroup>
                <div className="d-flex flex-row justify-content-center align-items-center gap-2">
                    <InputGroup className="mb-3 mt-5">
                        <InputGroup.Text id="basic-addon1">City</InputGroup.Text>
                        <Form.Control
                            type="text"
                            value={city}
                            onChange={e => setCity(e.target.value)}
                            placeholder="City"
                            aria-label="City"
                            aria-describedby="basic-addon1"
                        />
                    </InputGroup>
                    <InputGroup className="mb-3 mt-5">
                        <InputGroup.Text id="basic-addon1">Postal Code</InputGroup.Text>
                        <Form.Control
                            type="text"
                            value={code_postal}
                            onChange={e => setCode_postal(e.target.value)}
                            placeholder="Code Postal"
                            aria-label="code_postal"
                            aria-describedby="basic-addon1"
                        />
                    </InputGroup>
                </div>
                <InputGroup className="mt-5">
                    <InputGroup.Text id="basic-addon1">Address</InputGroup.Text>
                    <Form.Control
                        type="text"
                        value={address}
                        onChange={e => setAddress(e.target.value)}
                    />
                </InputGroup>
                <h1 className="mt-5">Card</h1>
                <div className="d-flex flex-column justify-content-center align-items-center gap-3 w-100 mt-3">
                    <div className="d-flex flex-row w-100">
                        <div className="input-group mb-3 d-flex flex-row w-100">
                            <span className="input-group-text">Card number:</span>
                            <CardNumberElement className="form-control d-flex flex-column justify-content-center"/>
                        </div>
                    </div>
                    <div className="d-flex justify-content-between align-items-center gap-2 w-100">
                        <div className="d-flex flex-row justify-content-center align-items-center w-50">
                            <div className="input-group mb-3 d-flex flex-row">
                                <span className="input-group-text">Expiration date:</span>
                                <CardExpiryElement className="form-control d-flex flex-column justify-content-center"/>
                            </div>
                        </div>
                        <div className="d-flex flex-row justify-content-center align-items-center w-50">
                            <div className="input-group mb-3 d-flex flex-row">
                                <span className="input-group-text">CVC:</span>
                                <CardCvcElement className="form-control d-flex flex-column justify-content-center"/>
                            </div>
                        </div>
                    </div>
                    <Button variant={"primary"} className="w-100" onClick={handlePay}>Pay</Button>
                </div>
            </Container>

            {
                show && (
                    <Alert variant="danger" onClose={() => setShow(false)} dismissible style={{position: "absolute"}}>
                        <Alert.Heading>Oh snap! You got an error!</Alert.Heading>
                        <p>
                            {errorMessage}
                        </p>
                    </Alert>
                )
            }

        </div>
    );
};

export default PaymentComponent;
