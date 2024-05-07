import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";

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

    useEffect(() => {
        const token = localStorage.getItem('token'); // 获取 token
        if (token) {
            axios.get<User>('https://localhost:8000/api/user/redacted@example.com', {
                headers: {
                    Accept: 'application/json',
                    'Authorization': `Bearer ${token}`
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

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setUser(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSave = () => {
        const token = localStorage.getItem('token');
        if (token) {
            axios.post('https://localhost:8000/api/user/update', user, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }).then(response => {
                console.log("Profile updated", response.data);
            }).catch(error => {
                console.error('Update error!', error);
            });
        }
    };

    return (
        <Form>
            <Form.Group className="mb-3" controlId="formEmail">
                <Form.Label>Email address</Form.Label>
                <Form.Control
                    type="email"
                    placeholder="name@example.com"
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
    );
}

export default ProfileComponents;
