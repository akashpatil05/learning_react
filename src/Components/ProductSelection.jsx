import { useState } from 'react';
import './ProductSelection.css';
import DetailsModal from './DetailsModal';

const ProductSelection = ({ onBackHome }) => {
  const [showDetails, setShowDetails] = useState(false);
  const [activeSection, setActiveSection] = useState('venue');
  const [numPeople, setNumPeople] = useState(0);

  // Room data with images
  const [rooms, setRooms] = useState([
    { 
      id: 1, 
      name: 'Conference Room', 
      capacity: 15, 
      price: 1500, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop'
    },
    { 
      id: 2, 
      name: 'Auditorium Hall', 
      capacity: 200, 
      price: 5500, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1540575467063-178f50002e87?w=300&h=200&fit=crop'
    },
    { 
      id: 3, 
      name: 'Presentation Room', 
      capacity: 50, 
      price: 3500, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&h=200&fit=crop'
    },
    { 
      id: 4, 
      name: 'Large Meeting Room', 
      capacity: 10, 
      price: 1000, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop'
    },
    { 
      id: 5, 
      name: 'Small Meeting Room', 
      capacity: 5, 
      price: 800, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop'
    }
  ]);

  // Add-ons data with images
  const [addOns, setAddOns] = useState([
    { 
      id: 1, 
      name: 'Projectors', 
      price: 200, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=300&h=200&fit=crop'
    },
    { 
      id: 2, 
      name: 'Speaker', 
      price: 35, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop'
    },
    { 
      id: 3, 
      name: 'Microphones', 
      price: 45, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1516627145497-ae6968895b2f?w=300&h=200&fit=crop'
    },
    { 
      id: 4, 
      name: 'Whiteboards', 
      price: 80, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop'
    },
    { 
      id: 5, 
      name: 'Signage', 
      price: 80, 
      quantity: 0,
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=300&h=200&fit=crop'
    }
  ]);

  // Meals data
  const [meals, setMeals] = useState([
    { id: 1, name: 'Breakfast', pricePerPerson: 50, selected: false },
    { id: 2, name: 'Lunch', pricePerPerson: 65, selected: false },
    { id: 3, name: 'High Tea', pricePerPerson: 25, selected: false },
    { id: 4, name: 'Dinner', pricePerPerson: 70, selected: false }
  ]);

  // Room handlers
  const handleRoomIncrement = (id) => {
    setRooms(rooms.map(room =>
      room.id === id ? { ...room, quantity: room.quantity + 1 } : room
    ));
  };

  const handleRoomDecrement = (id) => {
    setRooms(rooms.map(room =>
      room.id === id && room.quantity > 0 ? { ...room, quantity: room.quantity - 1 } : room
    ));
  };

  // Add-ons handlers
  const handleAddOnIncrement = (id) => {
    setAddOns(addOns.map(addOn =>
      addOn.id === id ? { ...addOn, quantity: addOn.quantity + 1 } : addOn
    ));
  };

  const handleAddOnDecrement = (id) => {
    setAddOns(addOns.map(addOn =>
      addOn.id === id && addOn.quantity > 0 ? { ...addOn, quantity: addOn.quantity - 1 } : addOn
    ));
  };

  // Meals handlers
  const handleMealToggle = (id) => {
    setMeals(meals.map(meal =>
      meal.id === id ? { ...meal, selected: !meal.selected } : meal
    ));
  };

  return (
    <div className="product-selection">
      <header className="selection-header">
        <div className="header-title">
          <h1>Conference Expense Planner</h1>
        </div>
        <nav className="header-tabs">
          <button 
            className={`tab-btn ${activeSection === 'venue' ? 'active' : ''}`}
            onClick={() => setActiveSection('venue')}
          >
            Venue
          </button>
          <button 
            className={`tab-btn ${activeSection === 'addons' ? 'active' : ''}`}
            onClick={() => setActiveSection('addons')}
          >
            Add-ons
          </button>
          <button 
            className={`tab-btn ${activeSection === 'meals' ? 'active' : ''}`}
            onClick={() => setActiveSection('meals')}
          >
            Meals
          </button>
        </nav>
        <button className="show-details-btn" onClick={() => setShowDetails(true)}>
          Show Details
        </button>
      </header>

      <div className="content">
        {/* Rooms Section */}
        {activeSection === 'venue' && (
          <section className="section">
            <h2>Venue Room Selection</h2>
            <div className="items-grid">
              {rooms.map(room => (
                <div key={room.id} className="item-card">
                  <img src={room.image} alt={room.name} className="item-image" />
                  <div className="item-info">
                    <h3>{room.name}</h3>
                    <p>Capacity:{room.capacity}</p>
                    <p className="price">${room.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => handleRoomDecrement(room.id)}
                    >
                      −
                    </button>
                    <span className="quantity">{room.quantity}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => handleRoomIncrement(room.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Add-ons Section */}
        {activeSection === 'addons' && (
          <section className="section">
            <h2>Add-ons Selection</h2>
            <div className="items-grid">
              {addOns.map(addOn => (
                <div key={addOn.id} className="item-card">
                  <img src={addOn.image} alt={addOn.name} className="item-image" />
                  <div className="item-info">
                    <h3>{addOn.name}</h3>
                    <p className="price">${addOn.price}</p>
                  </div>
                  <div className="quantity-controls">
                    <button 
                      className="qty-btn"
                      onClick={() => handleAddOnDecrement(addOn.id)}
                    >
                      −
                    </button>
                    <span className="quantity">{addOn.quantity}</span>
                    <button 
                      className="qty-btn"
                      onClick={() => handleAddOnIncrement(addOn.id)}
                    >
                      +
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Meals Section */}
        {activeSection === 'meals' && (
          <section className="section">
            <h2>Meals Selection</h2>
            <div className="meals-container">
              <div className="people-input-group">
                <label htmlFor="numPeople">Number of People:</label>
                <input 
                  id="numPeople"
                  type="number" 
                  min="0"
                  value={numPeople}
                  onChange={(e) => setNumPeople(parseInt(e.target.value) || 0)}
                  placeholder="0"
                  className="people-input"
                />
              </div>
              <div className="meals-grid">
                {meals.map(meal => (
                  <div key={meal.id} className="meal-checkbox-item">
                    <label>
                      <input 
                        type="checkbox" 
                        checked={meal.selected}
                        onChange={() => handleMealToggle(meal.id)}
                      />
                      <span className="meal-name">{meal.name}</span>
                    </label>
                    <p className="meal-price">${meal.pricePerPerson}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Details Modal */}
      {showDetails && (
        <DetailsModal
          rooms={rooms}
          addOns={addOns}
          meals={meals}
          numPeople={numPeople}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
};

export default ProductSelection;
