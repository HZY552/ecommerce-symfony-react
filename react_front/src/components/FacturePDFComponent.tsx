import React, {FC, useEffect, useState} from "react";
import {useParams} from "react-router-dom";
import axios from "axios";
import Container from "react-bootstrap/Container";
import PDFComponent from "./PDFComponent";
import {PDFViewer} from "@react-pdf/renderer";

interface Products {
    id : string,
    name: string,
    price: string,
    image1 : string,
    qte : string
}

interface FactureDate {
    date : string,
    timezone_type : number,
    timezone : string
}
interface Facture {
    id : string,
    price : string,
    payment_id : string,
    isdelete : boolean,
    commande_id : string,
    products : Products[],
    payment_method_id : string,
    date : FactureDate,
    name : string,
    user_email : string,
    phone : string,
    address : string
}

const FacturePDFComponent : React.FC = () => {
    const { id } = useParams<{id: string}>();
    const [facture, setFacture ] = useState<Facture | null>(null);

    useEffect(() => {
        axios.get('https://localhost:8000/api/user/get_factureById/' + id,
            {
                headers : {
                    'Accept': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            })
            .then(response => {
                setFacture(response.data);
            })
            .catch(error => {
                console.log(error)
            })
    }, []);

    return (
        <Container className="d-flex flex-column justify-content-center align-items-center p-5">
            <h1 className="mt-4 mb-4">Bill {facture?.id}</h1>
            {facture && (
                <PDFViewer style={{ width: '100%', height: '93vh' }}>
                    <PDFComponent facture={facture} />
                </PDFViewer>
            )}
        </Container>
    )
}

export default FacturePDFComponent;