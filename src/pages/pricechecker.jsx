import { useEffect, useState } from 'react';
import ProductDetails from '../gg/productdetails';
import BillingDetails from '../gg/billingdetails';

function PriceChecker() {
  // Set document title when component mounts
  useEffect(() => {
    document.title = 'Price Checker';
  }, []);

  // State to hold billing data
  const [billingData, setBillingData] = useState(null);

  // Function to handle calculation from ProductDetails
  const handleCalculate = (data) => {
    setBillingData(data);
  };

  // Function to handle reset from ProductDetails
  const handleReset = () => {
    setBillingData(null);
  };

  return (
    <div>
      <h1>Price Checker</h1>
      <ProductDetails onCalculate={handleCalculate} onReset={handleReset} />
      {billingData && <BillingDetails data={billingData} />}
    </div>
  );
}

export default PriceChecker;