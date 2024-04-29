import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

function AutoLayoutExample() {
    return (
        <Container className="m-3 p-4">
            <Row>
                <Col>
                    <h5>T-WEB-600-PAR_7</h5>
                    <p>T-WEB-600-PAR_7 est votre expert en intégration PC Gamer & PC Professionnels ! Neone est un assembleur de configuration gaming sur mesure et de PC Gaming sur mesure.</p>
                </Col>
                <Col>Qui sommes-nous ?</Col>
                <Col>Montage PC</Col>
                <Col>Politique de confidentialité</Col>
            </Row>
        </Container>
    );
}

export default AutoLayoutExample;