import Card from '../Card/Card';
import './Main.css';

const Main = ({ items }) => {
  return (
    <div className="card-list">
      {items.map((item) => (
        <Card 
          key={item.id} 
          title={item.title} 
          description={item.description} 
          image={item.image} 
        />
      ))}
    </div>
  );
};

export default Main;