import { Carousel } from 'react-bootstrap';
import { banners } from '../data/bannerImage';

function HeroCarousel() {
  return (
    <Carousel fade interval={3000}>
      {banners.map((item, index) => (
        <Carousel.Item key={index}>
          <img
            className="d-block w-100"
            src={item.image}
            alt={item.title}
          />
          <Carousel.Caption>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
          </Carousel.Caption>
        </Carousel.Item>
      ))}
    </Carousel>
  );
}

export default HeroCarousel;
