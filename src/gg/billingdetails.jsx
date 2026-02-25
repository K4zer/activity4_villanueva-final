function BillingDetails({ data }) {
  if (!data) return null;

  return (
    <div>
      <h2>Billing Details</h2>
      <div>
        <p><strong>Product Name:</strong> {data.productName}</p>
        <p><strong>Quantity:</strong> {data.quantity}</p>
        <p><strong>Unit Price:</strong> ₱{data.unitPrice.toFixed(2)}</p>
        <p><strong>Total Price:</strong> ₱{data.total.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default BillingDetails;