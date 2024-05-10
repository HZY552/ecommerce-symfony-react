import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { useAuth } from '../AuthProvider';
import StoreMenu from "./StoreMenu";
import {ButtonGroup, Dropdown, DropdownButton} from "react-bootstrap";

interface Subcategory {
    name: string;
}

interface Category {
    name: string;
    subcategory: Subcategory[];
}

function NavScrollExample() {
    const [categories, setCategories] = useState<Category[]>([]);
    const { token } = useAuth();

    useEffect(() => {
        axios.get('https://localhost:8000/api/category/get_all_category',{
            headers:{
                Accept: 'application/json',
            }
        })
            .then(response => {
                setCategories(response.data);
            })
            .catch(error => {
                console.error('There was an error!', error);
            });
    }, []);

    const clear_token = () =>{
        localStorage.removeItem('token');
        window.location.reload();
    }

    return (
        <header className="top-0 bg-white shadow-lg bg-white" style={{ position: "sticky", zIndex: 99 }}>
            <Navbar expand="lg" className="p-4">
                <Container fluid>
                    <Navbar.Brand href="/">
                        <img
                        src="http://localhost:3000/storelogo.png"
                        width="250"
                        height="100"
                        alt="logo"
                        />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll" style={{ justifyContent: 'center' }}>

                        <Nav className="my-2 my-lg-0">
                            {categories.map(category => (
                                <NavDropdown title={category.name} key={category.name}>
                                    {category.subcategory.map(sub => (
                                        <NavDropdown.Item key={sub.name} href={`/category/${category.name}/${sub.name}`} className="p-3">
                                            {sub.name}
                                        </NavDropdown.Item>
                                    ))}
                                </NavDropdown>
                            ))}
                        </Nav>
                    </Navbar.Collapse>
                    {token ? (
                        <Nav>
                            <DropdownButton
                                as={ButtonGroup}
                                title="User"
                                id="bg-vertical-dropdown-1"
                            >
                                <Dropdown.Item eventKey="1" href="/user/profile">Profile</Dropdown.Item>
                                <Dropdown.Item eventKey="2" href="/user/change_password">Change Password</Dropdown.Item>
                                <Dropdown.Item eventKey="3" href="/user/commandes">Commandes</Dropdown.Item>
                                <Dropdown.Item eventKey="4" href="/user/factures">Factures</Dropdown.Item>
                                <Dropdown.Item eventKey="5" onClick={clear_token}>LogOut</Dropdown.Item>
                            </DropdownButton>
                        </Nav>
                    ) : (
                        <Nav>
                            <Nav.Link href="/login">S'identifier</Nav.Link>
                            <Nav.Link href="/register">Inscription</Nav.Link>
                        </Nav>
                    )}
                    <StoreMenu></StoreMenu>
                </Container>
            </Navbar>
        </header>
    );
}


export default NavScrollExample;
