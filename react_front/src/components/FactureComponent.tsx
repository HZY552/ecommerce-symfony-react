import React, {FC, useEffect, useState} from "react";
import axios from "axios";
import Card from "react-bootstrap/Card";
import {Badge} from "react-bootstrap";
import Alert from "react-bootstrap/Alert";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";

interface Products {
    id : string,
    name: string,
    price: string,
    image1 : string,
    qte : string
}

interface FactureDate {
    date : string,
    timezone_type : number,
    timezone : string
}
interface Facture {
    id : string,
    price : string,
    payment_id : string,
    isdelete : boolean,
    commande_id : string,
    products : Products[],
    payment_method_id : string,
    date : FactureDate,
    name : string,
    user_email : string,
    phone : string,
    address : string
}
const FactureComponent: FC = () => {
    const [factures, setFactures ] = useState<Facture[] | null>(null);
    const [show, setShow] = useState(false);
    const [errorMessage,seterrorMessage] = useState("");


    useEffect(() => {
        axios.get('https://localhost:8000/api/user/facture/all',
            {
                headers : {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            .then(response => {
                setFactures(response.data);
            })
            .catch(error => {
            console.log(error)
        })
    }, []);

    const handleDeleteBill = (bill_id : string) => {
        console.log(bill_id)
    }

    return (
        <Container className="p-5">
            <h1 className="text-center mb-5">Factures</h1>
            <div className="d-flex flex-column justify-content-center align-items-center gap-3">
                {factures?.map((facture, index) => {
                    return (
                        <Card border={"success"} className="w-100 mb-3" key={index}>
                            <Card.Header className="d-flex flex-row justify-content-start align-items-center gap-2">
                                Bill Number: {facture.id} <Badge bg={"primary"}>Bill
                                Date: {new Date(facture.date.date.toString()).toLocaleDateString()}</Badge>
                            </Card.Header>
                            {facture.products.map((product, productIndex) => (
                                <Card.Body
                                    className="d-flex flex-row justify-content-start align-items-center gap-2"
                                    key={product.id}
                                >
                                    <Card.Img
                                        src={`https://localhost:8000/product_images/${product.image1}`}
                                        style={{
                                            padding: '10px',
                                            maxHeight: '200px',
                                            width: 'auto',
                                        }}
                                    />
                                    <div className="d-flex flex-column gap-5">
                                        <a href={'http://localhost:3000/product/' + product.id}
                                           style={{color: "black"}}>
                                            <Card.Title>{product.name}</Card.Title>
                                        </a>
                                        <div className="d-flex flex-row gap-2 justify-content-start align-items-center">
                                            <Alert variant="danger" style={{maxWidth: '75%'}}>
                                                {product.price}
                                            </Alert>
                                            <strong>X</strong>
                                            <Badge bg="success">{product.qte}</Badge>
                                        </div>
                                    </div>
                                </Card.Body>
                            ))}
                            <div className="d-flex flex-row justify-content-end align-items-center gap-2 p-3">
                                <Button variant={"danger"}
                                        onClick={() => handleDeleteBill(facture.id)}>Delete</Button>
                                <Button variant={"primary"} href={'http://localhost:3000/user/factures/id/' + facture.id }>Show Bill PDF</Button>
                                <Alert key="success" variant="success">
                                    Total : {facture.price + " €"}
                                </Alert>
                            </div>
                        </Card>
                    );
                })}
            </div>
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
        </Container>
    )
}

export default FactureComponent;