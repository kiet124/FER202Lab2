import { Row, Col } from 'react-bootstrap';
import pizzaList from '../data/pizzaList';
import PizzaItem from './PizzaItem';

function PizzaList() {
  return (
    <div className="my-5">
      <h2 className="text-center mb-4">Our Menu</h2>
      <Row>
        {pizzaList.map((pizza) => (
          <Col md={4} className="mb-4" key={pizza.id}>
            <PizzaItem pizza={pizza} />
          </Col>
        ))}
      </Row>
    </div>
  );
}

export default PizzaList;
