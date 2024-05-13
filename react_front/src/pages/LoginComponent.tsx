import React, {useEffect, useState} from 'react';
import Form from 'react-bootstrap/Form';
import InputGroup from 'react-bootstrap/InputGroup';
import Container from "react-bootstrap/Container";
import Button from 'react-bootstrap/Button';
import axios from "axios";
import { useNavigate } from 'react-router-dom';

interface token {
    token: string;
}

    const LoginComponent: React.FC = () => {
        const [userEmail,setUserEmail] = useState('');
        const [password, setPassword] = useState('');
        const [token, setToken] = useState<token>();
        let navigate = useNavigate();

<<<<<<< HEAD
        axios.post('http://localhost:8000/api/login',{
            email: userEmail,
            password: password,
        },{
            headers:{
                Accept: 'application/json',
=======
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
                if (response.data.token !== null && response.data.token !== undefined && response.data.token !== ' ' && response.data.token !== ''){
                    setToken(response.data.token);
                    localStorage.setItem('token', response.data.token);
                    window.location.href = "/";
                }
            }).catch(error => {
                console.error('There was an error!', error);
            })
        }

    useEffect(() => {
        const handleKeylogin = (event: KeyboardEvent) => {
            if (event.key === 'Enter') {
                handleLogin(); // Appelle la fonction de connexion
>>>>>>> bdd771d4a70d9b5ac305e6ff46e6892135d051ca
            }
        };

        document.addEventListener('keydown', handleKeylogin);

        return () => {
            document.removeEventListener('keydown', handleKeylogin);
        };

    }, []); // [] signifie que l'effet ne se déclenche qu'une seule fois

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