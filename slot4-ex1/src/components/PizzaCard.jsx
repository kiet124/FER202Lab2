import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import { Link } from 'react-router-dom';

function PizzaCard({ pizza }) {
  return (
    <Card className="h-100">
      <Card.Img variant="top" src={pizza.image} />
      <Card.Body>
        <Card.Title>{pizza.name}</Card.Title>
        <Card.Text>{pizza.description}</Card.Text>

        <p>
          <strong>${pizza.price}</strong>{' '}
          {pizza.oldPrice && (
            <del className="text-muted">${pizza.oldPrice}</del>
          )}
        </p>

        <Link to={`/pizza/${pizza.id}`}>
          <Button variant="dark">View Details</Button>
        </Link>
      </Card.Body>
    </Card>
  );
}

export default PizzaCard;
