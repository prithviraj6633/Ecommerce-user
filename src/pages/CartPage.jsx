import React from "react";
import { Container, ListGroup, Button } from "react-bootstrap";

const CartPage = ({ cart, setCart }) => {
  // Increase quantity
  const increaseQty = (id) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  // Decrease quantity
  const decreaseQty = (id) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty - 1 } : item
        )
        .filter((item) => item.qty > 0) // remove if qty becomes 0
    );
  };

  // Remove item
  const removeItem = (id) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== id));
  };

  // Calculate total
  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  return (
    <Container className="mt-4">
      <h2>Your Cart</h2>
      {cart.length === 0 ? (
        <p className="text-muted">Your cart is empty.</p>
      ) : (
        <>
          <ListGroup>
            {cart.map((item, i) => (
              <ListGroup.Item
                key={i}
                className="d-flex justify-content-between align-items-center"
              >
                <div>
                  <strong>{item.name}</strong> <br />
                  ₹{item.price} x {item.qty} = ₹{item.price * item.qty}
                </div>
                <div className="d-flex align-items-center gap-2">
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </Button>
                  <span>{item.qty}</span>
                  <Button
                    variant="outline-secondary"
                    size="sm"
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </Button>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => removeItem(item.id)}
                  >
                    Remove
                  </Button>
                </div>
              </ListGroup.Item>
            ))}
          </ListGroup>

          <h4 className="text-end mt-3">Total: ₹{totalPrice}</h4>
        </>
      )}
    </Container>
  );
};

export default CartPage;
