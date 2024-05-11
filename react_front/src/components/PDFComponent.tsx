import React from 'react';
import { Page, Text, View, Document, StyleSheet, Image} from '@react-pdf/renderer';

// 创建样式
const styles = StyleSheet.create({
    page: {
        flexDirection: 'column',
        backgroundColor: '#E4E4E4'
    },
    section: {
        margin: 10,
        padding: 10,
        flexGrow: 1
    },
    line: {
        marginTop: 5,
        marginBottom: 5,
        borderTop: '1px solid #000',
        height: 1
    }
});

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

interface PDFComponentProps {
    facture: Facture;
}

const PDFComponent : React.FC<PDFComponentProps> = ({ facture }) => (
    <Document>
        <Page size="A4" style={styles.page}>
            <View style={styles.section}>
                <Image src={'http://localhost:3000/storelogo.png'} style={{height: "50px",borderRadius:"15px",width:"100px"}}/>
                <Text style={{textAlign:"center",marginTop:"15px",marginBottom:"15px"}}>Facture ：{facture.id}</Text>
                <Text style={{textAlign:"left",marginTop:"15px",marginBottom:"5px",fontSize:"10px"}}>{new Date(facture.date.date.toString()).toLocaleDateString()}</Text>
                <Text style={{textAlign:"right",marginTop:"15px",marginBottom:"5px",fontSize:"10px"}}>{facture.user_email}</Text>
                <Text style={{textAlign:"right",marginTop:"5px",marginBottom:"5px",fontSize:"10px"}}>{facture.phone}</Text>
                <Text style={{textAlign:"right",marginTop:"5px",marginBottom:"5px",fontSize:"10px"}}>{facture.address}</Text>
                <Text style={{textAlign:"right",marginTop:"5px",marginBottom:"5px",fontSize:"10px"}}>{facture.name}</Text>
                <Text style={{textAlign:"right",marginTop:"5px",marginBottom:"5px",fontSize:"10px"}}>{facture.payment_method_id}</Text>
                {facture.products.map((product, productIndex) => (
                    <div key={productIndex}>
                        <View style={styles.line}/>
                        <Text style={{fontSize:"10px",marginTop:"15px"}}>{product.name}</Text>
                        <Text style={{fontSize:"10px",marginTop:"15px",textAlign:"right"}}>Price {product.price} €</Text>
                        <Text style={{fontSize:"10px",marginTop:"15px",textAlign:"right"}}>Qte x {product.qte}</Text>
                    </div>
                ))}
                <View style={styles.line}/>
                <Text style={{marginTop:"15px",textAlign:"right"}}>Total Price ：{facture.price}</Text>

            </View>
        </Page>
    </Document>
);

export default PDFComponent;
