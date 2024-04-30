import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Footer() {
    return (
        <div className="grey-background">
            <Container className="pt-5 pb-5 style={{ backgroundColor: 'transparent'}}">
                <Row>
                    <Col sm={4}>
                        <h5 className="text-center">Epi-Tech Store</h5>
                        <p>Votre expert en intégration PC Gamer & PC Professionnels! </p>
                        <p>Epi-Tech Store est un assembleur de configuration gaming sur mesure et de PC Gaming sur mesure.</p>
                    </Col>
                    <Col sm className="text-center">Qui sommes-nous?</Col>
                    <Col sm className="text-center">Montage PC</Col>
                    <Col sm className="text-center">Besoin d'aide?</Col>
                    <Col sm className="text-center">Politique de confidentialité</Col>
                </Row>
            </Container>
        </div>
    );
}

export default Footer;