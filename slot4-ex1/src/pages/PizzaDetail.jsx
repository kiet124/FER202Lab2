import { useParams } from 'react-router-dom';
import pizzaList from '../data/pizzaList';
import { Container } from 'react-bootstrap';

function PizzaDetail() {
  const { id } = useParams();
  const pizza = pizzaList.find((p) => p.id === Number(id));

  if (!pizza) return <h2>Pizza not found</h2>;

  return (
    <Container className="my-4">
      <h2>{pizza.name}</h2>
      <img src={pizza.image} alt={pizza.name} className="img-fluid mb-3" />
      <p>{pizza.description}</p>
      <p>
        <strong>${pizza.price}</strong>
      </p>
    </Container>
  );
}

export default PizzaDetail;
