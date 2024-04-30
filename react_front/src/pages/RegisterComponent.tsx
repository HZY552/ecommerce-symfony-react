import React, { useState } from 'react';
import axios from "axios";
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

interface token {
    token: string;
}

const RegisterComponent: React.FC = () => {
    const [userEmail, setUserEmail] = useState("");
    const [userPassword, setUserPassword] = useState("");
    const [userPasswordConfirm, setUserPasswordConfirm] = useState("");
    const [userPhone, setUserPhone] = useState("");
    const [userFirstName, setUserFirstName] = useState("");
    const [userLastName, setUserLastName] = useState("");
    const [userAddress, setUserAddress] = useState("");

    const handleRegister = async () => {
        if (userPassword === userPasswordConfirm){
            axios.post('https://localhost:8000/api/register',{
                email: userEmail,
                password: userPassword,
                firstname: userFirstName,
                lastname: userLastName,
                phone: userPhone,
                address: userAddress,
            },{
                headers:{
                    Accept: 'application/json',
                }
            }).then(response => {
                window.location.href = "/login";
            }).catch(error => {
                console.error('There was an error!', error);
            })
        }

    }

    return (
        <div>
            <h1 className="text-center p-3 mt-5">Register</h1>
            <Form className="w-75 p-5" style={{margin: 'auto'}}>
                <Form.Group className="mb-3" controlId="formBasicEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control type="email" placeholder="Enter email" value={userEmail}
                                  onChange={(e) => setUserEmail(e.target.value)}/>
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password</Form.Label>
                    <Form.Control type="password" placeholder="Password" value={userPassword}
                                  onChange={(e) => setUserPassword(e.target.value)}/>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Password Confirm</Form.Label>
                    <Form.Control type="password" placeholder="Password Confirm" value={userPasswordConfirm}
                                  onChange={(e) => setUserPasswordConfirm(e.target.value)}/>
                </Form.Group>

                <div className="d-flex justify-content-center align-items-center gap-3 flex-row w-100">
                    <Form.Group className="mb-3 w-100" controlId="formBasicPassword">
                        <Form.Label>First Name</Form.Label>
                        <Form.Control type="text" placeholder="First Name" value={userFirstName}
                                      onChange={(e) => setUserFirstName(e.target.value)}/>
                    </Form.Group>
                    <Form.Group className="mb-3 w-100" controlId="formBasicPassword">
                        <Form.Label>Last Name</Form.Label>
                        <Form.Control type="text" placeholder="Last Name" value={userLastName}
                                      onChange={(e) => setUserLastName(e.target.value)}/>
                    </Form.Group>
                </div>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control type="text" placeholder="01 23 45 67 89" value={userPhone}
                                  onChange={(e) => setUserPhone(e.target.value)}/>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicPassword">
                    <Form.Label>Address</Form.Label>
                    <Form.Control type="text" placeholder="xx Rue xxx xxxx" value={userAddress}
                                  onChange={(e) => setUserAddress(e.target.value)}/>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formBasicCheckbox">
                    <Form.Check type="checkbox" label="Accepte"/>
                </Form.Group>
                <Button variant="primary" type="button" onClick={handleRegister}>
                    Submit
                </Button>
            </Form>
        </div>

    );
};

export default RegisterComponent;