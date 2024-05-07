import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import {useParams} from "react-router-dom";
import { Modal } from 'react-bootstrap';

interface User {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    address: string;
}

const ProfileComponents = () => {
    const [user, setUser] = useState<User>({
        email: '',
        firstName: '',
        lastName: '',
        phone: '',
        address: ''
    }); // 使用 User 类型初始化状态
    const [showModal, setShowModal] = useState(false);
    const [isChanged, setIsChanged] = useState(false);
    const handleClose = () => setShowModal(false);
    const handleShow = () => setShowModal(true);

    useEffect(() => {

        const token = localStorage.getItem('token'); // 获取 token
        if (token) {
            axios.get<User>(`https://localhost:8000/api/user/get_user_profile`, {
                headers: {
                    Accept: 'application/json',
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                }
            }).then(response => {
                setUser(response.data);
            }).catch(error => {
                console.error('There was an error!', error);
            });
        } else {
            console.log('No token found');
        }

    }, []);



    useEffect(() => {
        // Define the function that handles the keydown event
        const handleKeyUpdate = (event: KeyboardEvent) => {
            if (event.key === "Enter") {
                console.log('Enter pressed');
                handleSave();
            }
        };

        // Add the event listener to the document
        document.addEventListener('keydown', handleKeyUpdate);

        // Return a cleanup function that will remove the event listener
        return () => {
            document.removeEventListener('keydown', handleKeyUpdate);
        };
    }, );



    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        // Mettre à jour l'état en utilisant la fonction de mise à jour
        setUser((prevState) => ({
            ...prevState, // Conserve les propriétés actuelles
            [name]: value, // Met à jour uniquement le champ modifié
        }));
        setIsChanged(true);
    };

    const handleSave = () => {
        if(isChanged){
            const token = localStorage.getItem('token');
            if (token) {
                axios.put('https://localhost:8000/api/user/update', user, {
                    headers: {
                        Accept: 'application/json',
                        'Authorization': `Bearer ${token}`,
                        'Content-Type': 'application/json'
                    }
                }).then(response => {
                    setUser(response.data);
                    console.log("Profile updated");
                    handleShow(); // Show the modal
                }).catch(error => {
                    console.error('Update error!', error);
                });
                console.log("Sending data:", user);
                setIsChanged(false);
            }else {
                console.log("No token available for authorization.");
            }
        }else{
            console.log("no changes");
        }

    };

    return (
        <>
            <Form>
                <Form.Group className="mb-3" controlId="formEmail">
                    <Form.Label>Email address</Form.Label>
                    <Form.Control
                        type="email"
                        value={user.email}
                        name="email"
                        disabled={true}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formFirstName">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Joe"
                        value={user.firstName}
                        name="firstName"
                        onChange={handleChange}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formLastName">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="Alla"
                        value={user.lastName}
                        name="lastName"
                        onChange={handleChange}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formPhone">
                    <Form.Label>Phone</Form.Label>
                    <Form.Control
                        type="tel"
                        placeholder="01 23 45 67 89"
                        value={user.phone}
                        name="phone"
                        onChange={handleChange}
                    />
                </Form.Group>
                <Form.Group className="mb-3" controlId="formAddress">
                    <Form.Label>Address</Form.Label>
                    <Form.Control
                        type="text"
                        placeholder="xx rue xxxxx"
                        value={user.address}
                        name="address"
                        onChange={handleChange}
                    />
                </Form.Group>
                <Button variant="primary" onClick={handleSave}>Save Changes</Button>
            </Form>
            <Modal show={showModal} onHide={handleClose} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Profile Updated</Modal.Title>
                </Modal.Header>
                <Modal.Body>Your profile has been updated successfully!</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ProfileComponents;
