import React, { useState } from 'react';
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import {ListGroup} from "react-bootstrap";

const UserProfileComponent: React.FC = () => {

    return (
        <div>
            <h2 className="text-center mt-5 mb-5">User Profile</h2>
            <Container className="p-3">
                <Row>
                    <Col>
                        <ListGroup as="ul">
                            <a href="/user/profile">
                                <ListGroup.Item as="li" active>
                                    Profile
                                </ListGroup.Item>
                            </a>
                            <a href="/user/changePassword">
                                <ListGroup.Item as="li">
                                    Change Password
                                </ListGroup.Item>
                            </a>
                            <a href="/user/changePassword">
                                <ListGroup.Item as="li">
                                    Commandes
                                </ListGroup.Item>
                            </a>
                            <a href="/user/changePassword">
                                <ListGroup.Item as="li">
                                    Facture
                                </ListGroup.Item>
                            </a>
                        </ListGroup>
                    </Col>
                    <Col xs={9}>

                    </Col>
                </Row>
            </Container>
        </div>

    );
};

export default UserProfileComponent;