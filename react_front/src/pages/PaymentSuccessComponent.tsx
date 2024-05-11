import React, { useEffect, useState } from 'react';
import {useLocation} from "react-router-dom";
import axios from "axios";
import Alert from "react-bootstrap/Alert";
import Container from "react-bootstrap/Container";
import Button from "react-bootstrap/Button";

function useQuery() {
    const location = useLocation();
    return new URLSearchParams(location.search);
}

interface User {
    email: string,
    roles: any[],
    firstName: string,
    lastName: string,
    phone: string,
    address: string
}

const PaymentSuccessComponent: React.FC = () => {

    const [user, setUser] = useState<User | null>(null);
    const [show, setShow] = useState(false);
    const [errorMessage,seterrorMessage] = useState("");

    const query = useQuery();
    const paymentIntentId = query.get('paymentIntentId');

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

                setTimeout(() => {
                    window.location.href = "http://localhost:3000/user/factures/id/" + paymentIntentId
                },3000)
            }
        ).catch(
            error => {
                setShow(true);
                seterrorMessage(error.toString());
            }
        );
    }, []);

    return (
        <Container className="p-5">
            <Alert variant="success">
                <Alert.Heading>Payment success</Alert.Heading>
                <p>
                    Thank you for your purchase on Epi - tech Store
                </p>
                <p>
                    This page will automatically jump to the invoice page
                </p>
                <p>
                    If this page does not redirect, please click the link below <a >Click</a>
                </p>
                <Button variant="success" href={'http://localhost:3000/user/factures/id/' + paymentIntentId}>View invoice</Button>
            </Alert>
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

export default PaymentSuccessComponent;