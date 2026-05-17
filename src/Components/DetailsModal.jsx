import './DetailsModal.css';

const DetailsModal = ({ rooms, addOns, meals, numPeople, onClose }) => {
  // Calculate all items with their subtotals
  const allItems = [
    ...rooms.filter(r => r.quantity > 0).map(r => ({
      type: r.name,
      unitCost: r.price,
      quantity: r.quantity,
      subtotal: r.price * r.quantity
    })),
    ...addOns.filter(a => a.quantity > 0).map(a => ({
      type: a.name,
      unitCost: a.price,
      quantity: a.quantity,
      subtotal: a.price * a.quantity
    })),
    ...meals.filter(m => m.selected).map(m => ({
      type: m.name,
      unitCost: m.pricePerPerson,
      quantity: `For ${numPeople} people`,
      subtotal: m.pricePerPerson * numPeople
    }))
  ];

  // Calculate total
  const total = allItems.reduce((sum, item) => sum + item.subtotal, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Total Cost for the Event</h2>
          <button className="close-btn" onClick={onClose}>×</button>
        </div>

        <div className="total-display">
          <p className="total-amount">${total.toFixed(2)}</p>
        </div>

        <div className="modal-body">
          {allItems.length === 0 ? (
            <p className="no-items">No items selected. Please add items to your order.</p>
          ) : (
            <table className="summary-table">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Unit Cost</th>
                  <th>Quantity</th>
                  <th>Total Cost</th>
                </tr>
              </thead>
              <tbody>
                {allItems.map((item, index) => (
                  <tr key={index}>
                    <td>{item.type}</td>
                    <td>${item.unitCost.toFixed(2)}</td>
                    <td>{item.quantity}</td>
                    <td>${item.subtotal.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        <div className="modal-footer">
          <button className="close-modal-btn" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;
