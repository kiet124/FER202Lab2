import { Card, Button } from 'react-bootstrap';

function PizzaItem({ pizza }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={pizza.image} />
      <Card.Body>
        <Card.Title>{pizza.name}</Card.Title>
        <Card.Text>{pizza.description}</Card.Text>
        <h5>${pizza.price}</h5>
        <Button variant="primary">Add to cart</Button>
      </Card.Body>
    </Card>
  );
}

export default PizzaItem;
