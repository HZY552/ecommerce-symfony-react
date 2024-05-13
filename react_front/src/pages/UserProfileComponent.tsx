import React, { useState } from 'react';
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import {ListGroup} from "react-bootstrap";
import ProfileComponents from "../components/ProfileComponents";
import CommandesComponent from "../components/CommandesComponent";
import FactureComponent from "../components/FactureComponent";
import {useParams} from "react-router-dom";





const UserProfileComponent: React.FC = () => {


    const { options } = useParams<{options: string}>();
    return (
        <div className="d-flex flex-column p-3 mt-5 mb-5">
            {options === "profile" ? (
                    <ProfileComponents></ProfileComponents>
                ) :
                ( options === "change_password" ? (
                        <p>change_password</p>
                    ) :
                    ( options === "commandes" ? (
                            <CommandesComponent></CommandesComponent>
                        ) : ( options === "factures" ? (
                                <FactureComponent></FactureComponent>
                            ) :
                    (
                        <p>null</p>
                    ))))}
        </div>
    );
};

export default UserProfileComponent;