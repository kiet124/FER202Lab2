import pizzaList from '../data/pizzaList';
import PizzaCard from '../components/PizzaCard';
import { Container, Row, Col } from 'react-bootstrap';

function PizzaList() {
  return (
    <Container className="my-4">
      <h2 className="text-center mb-4">Our Pizza Menu</h2>
      <Row>
        {pizzaList.map((pizza) => (
          <Col md={4} className="mb-4" key={pizza.id}>
            <PizzaCard pizza={pizza} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default PizzaList;
