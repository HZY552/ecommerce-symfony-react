import React, { useState } from 'react';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Container from "react-bootstrap/Container";
import Button from 'react-bootstrap/Button';
import axios from "axios";
import {AsyncLocalStorage} from "node:async_hooks";

interface token {
    token: string;
}

const LoginComponent: React.FC = () => {
    const [userEmail,setUserEmail] = useState('');
    const [password, setPassword] = useState('');
    const [token, setToken] = useState<token>();

    const handleLogin = async ()=> {
        axios.post('https://localhost:8000/api/login',{
            email: userEmail,
            password: password,
        },{
            headers:{
                Accept: 'application/json',
            }
        }).then(response => {
            setToken(response.data);
            console.log(response.data);
        }).catch(error => {
            console.error('There was an error!', error);
        })
    }

    return (
        // change style
        <Container className="pt-5 mt-5">
            <h1 className="text-center mb-5">Login to Epi-Tech Store</h1>
            <InputGroup className="mb-3 mt-5">
                <InputGroup.Text id="basic-addon1">E-mail</InputGroup.Text>
                <Form.Control
                    type="email"
                    value={userEmail}
                    onChange={e=> setUserEmail(e.target.value)}
                    placeholder="E-mail"
                    aria-label="E-mail"
                    aria-describedby="basic-addon1"
                />
            </InputGroup>

            <InputGroup>
                <InputGroup.Text>Password</InputGroup.Text>
                <Form.Control
                    type="password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Password"
                    aria-label="Password"
                    aria-describedby="basic-addon1"
                />
            </InputGroup>
            <div className="d-flex justify-content-end">
                <Button type="submit" onClick={handleLogin} className="mt-5 w-25">Login </Button>
            </div>

        </Container>
    );
};

export default LoginComponent;