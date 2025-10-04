import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import OrderForm from "./OrderForm.jsx";
import UserForm from "./UserForm.jsx";

const root = createRoot(document.getElementById("root"));
root.render(
  <StrictMode>
    <>
      <App />
      <UserForm />
      <OrderForm />
    </>
  </StrictMode>
);
