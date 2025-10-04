import React, { useState } from "react";

function OrderForm() {
  const [order, setOrder] = useState({
    product: "",
    quantity: "",
    address: "",
  });

  const handleChange = (e) => {
    setOrder({ ...order, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Order Placed!\nProduct: ${order.product}\nQuantity: ${order.quantity}\nAddress: ${order.address}`
    );
  };

  return (
    <div className="form-container">
      <h2>Order Details Form</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="product"
          placeholder="Enter product name"
          value={order.product}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="quantity"
          placeholder="Enter quantity"
          value={order.quantity}
          onChange={handleChange}
          required
        />
        <textarea
          name="address"
          placeholder="Enter delivery address"
          value={order.address}
          onChange={handleChange}
          required
        />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default OrderForm;
