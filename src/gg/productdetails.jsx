import { useState } from 'react';

function ProductDetails({ onCalculate, onReset }) {
  const [productName, setProductName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unitPrice, setUnitPrice] = useState('');

  const handleCalculate = () => {
    if (productName && quantity && unitPrice) {
      const total = parseFloat(quantity) * parseFloat(unitPrice);
      const data = {
        productName,
        quantity: parseFloat(quantity),
        unitPrice: parseFloat(unitPrice),
        total
      };
      onCalculate(data);
    }
  };

  const handleReset = () => {
    setProductName('');
    setQuantity('');
    setUnitPrice('');
    onReset();
  };

  return (
    <div>
      <h2>Product Details</h2>
      <div>
        <label>
          Product Name:
          <input
            type="text"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Quantity:
          <input
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
          />
        </label>
      </div>
      <div>
        <label>
          Unit Price:
          <input
            type="number"
            step="0.01"
            value={unitPrice}
            onChange={(e) => setUnitPrice(e.target.value)}
          />
        </label>
      </div>
      <div>
        <button onClick={handleCalculate}>Calculate</button>
        <button onClick={handleReset}>Reset</button>
      </div>
    </div>
  );
}

export default ProductDetails;