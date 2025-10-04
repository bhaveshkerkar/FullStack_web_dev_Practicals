import React, { useState } from "react";

function OrderForm() {
  // controlled form state
  const [order, setOrder] = useState({
    product: "",
    quantity: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setOrder({ ...order, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Order Details:\nProduct: ${order.product}\nQuantity: ${order.quantity}`
    );
  };

  return (
    <div>
      <h2>Order Details Form</h2>
      <form onSubmit={handleSubmit}>
        <label>
          Product:
          <input
            type="text"
            name="product"
            value={order.product}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Quantity:
          <input
            type="number"
            name="quantity"
            value={order.quantity}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <button type="submit">Place Order</button>
      </form>
    </div>
  );
}

export default OrderForm;
