import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function Footer() {
    return (
        <Container className="m-3 p-4">
            <Row>
                <Col sm={4}>
                    <h5>Epi Tech Store</h5>
                    <p>Votre expert en intégration PC Gamer & PC Professionnels ! </p>
                    <p>Epi Tech Store est un assembleur de configuration gaming sur mesure et de PC Gaming sur mesure.</p>
                </Col>
                <Col sm={2}>Qui sommes-nous ?</Col>
                <Col sm={2}>Montage PC</Col>
                <Col sm={2}>Besoin d'aide?</Col>
                <Col sm={2}>Politique de confidentialité</Col>

            </Row>
        </Container>
    );
}

export default Footer;