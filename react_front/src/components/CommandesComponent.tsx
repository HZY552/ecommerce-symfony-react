import React, {useEffect, useState} from 'react';
import axios from "axios";
import Alert from "react-bootstrap/Alert";
import Container from "react-bootstrap/Container";
import Card from "react-bootstrap/Card";
import {Badge, Modal} from "react-bootstrap";
import {toNumber} from "lodash";
import Button from "react-bootstrap/Button";

interface Product {
    id : string,
    name : string,
    price : string,
    image1 : string,
    qte : string,
}

interface CommandeDate {
    date : string,
    timezone_type : number,
    timezone : string
}

interface Commande {
    id : string,
    user_id : string,
    products : Product[],
    product_qte : string,
    date_create : CommandeDate,
    isdelete : boolean,
    is_pay : boolean,
    totalPrice : number
    facture_id: string
}

const CommandesComponent : React.FC = () => {

    const [show, setShow] = useState(false);
    const [errorMessage,seterrorMessage] = useState("");
    const [commandes, setCommandes] = useState<Commande[] | null>(null);
    const [totalPrice,setTotalPrice] = useState<Number>(0);

    const [showdiag, setShowDiag] = useState(false);

    const handleShowDiagClose = () => setShowDiag(false);
    const handleShowDiagShow = () => setShowDiag(true);

    useEffect(() => {
        axios.get('https://localhost:8000/api/user/commande/all',{
            headers : {
                'Accept': 'application/json',
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        }).then(response => {
            setCommandes(response.data);

        }).catch(error => {
            setShow(true);
            seterrorMessage(error.toString())
        })
    }, []);

    const handleDeleteCommande = (commande_id : string) => {
        const isConfirmed = window.confirm("Are you sure you want to delete?");
        if (isConfirmed) {
            axios.delete('https://localhost:8000/api/delete_commande/' + commande_id,
                {
                    headers : {
                        'Accept': 'application/json',
                        'Authorization': `Bearer ${localStorage.getItem('token')}`
                    }
                }
                )
                .then(response => {
                    alert(`Commande ${commande_id} deleted successfully.`);
                    window.location.reload();
                })
                .catch(error => {
                setShow(true);
                seterrorMessage(error.toString());
            })

        } else {
            alert("Delete operation cancelled.");
        }
    }

    return (
        <Container className="p-5">
            <h1 className="text-center mb-5">Commandes</h1>
            <div className="d-flex flex-column justify-content-center align-items-center gap-3">
                {commandes?.map((commande, index) => {

                    return (
                        <Card border={commande.is_pay ? "success" : "danger"} className="w-100 mb-3" key={index}>
                            <Card.Header className="d-flex flex-row justify-content-start align-items-center gap-2">
                                Order Number: {commande.id} <Badge bg={"primary"}>Order Date: {new Date(commande.date_create.date.toString()).toLocaleDateString()}</Badge>
                                <Badge bg={commande.is_pay ? "success" : "danger"}>
                                    {commande.is_pay ? `Paid` : "Unpaid"}
                                </Badge>
                            </Card.Header>
                            {commande.products.map((product, productIndex) => (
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
                                        <a href={'http://localhost:3000/product/' + product.id} style={{color:"black"}}>
                                            <Card.Title>{product.name}</Card.Title>
                                        </a>
                                        <div className="d-flex flex-row gap-2 justify-content-start align-items-center">
                                            <Alert variant="danger" style={{ maxWidth: '75%' }}>
                                                {product.price}
                                            </Alert>
                                            <strong>X</strong>
                                            <Badge bg="success">{product.qte}</Badge>
                                        </div>
                                    </div>
                                </Card.Body>
                            ))}
                            <div className="d-flex flex-row justify-content-end align-items-center gap-2 p-3">

                                {
                                    commande.is_pay && (
                                        <Button variant={"success"} href={'http://localhost:3000/user/factures/id/' + commande.facture_id }>View invoice</Button>
                                    )
                                }

                                {
                                    !commande.is_pay && (
                                        <Button variant={"primary"} href={'http://localhost:3000/payment?commande_id=' + commande.id}>To Pay</Button>
                                    )
                                }
                                <Button variant={"danger"} onClick={() => handleDeleteCommande(commande.id)}>Delete</Button>
                                <Alert key="success" variant="success">
                                    Total : {commande.totalPrice + " €"}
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

export default CommandesComponent;