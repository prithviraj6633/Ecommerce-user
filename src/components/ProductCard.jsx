import React from "react";
import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

function ProductCard({ product, addToCart }) {
  return (
    <Card className="h-100 shadow-sm">
      <Card.Body>
        <Card.Title>{product.name}</Card.Title>
        <Card.Text>
          <strong>₹{product.price}</strong> <br />
          Category: {product.category?.name} <br />
          Brand: {product.brand?.name}
        </Card.Text>
        <div className="d-flex justify-content-between">
          <Button as={Link} to={`/product/${product.id}`} variant="secondary" size="sm">
            View
          </Button>
          <Button onClick={() => addToCart(product)} variant="primary" size="sm">
            Add to Cart
          </Button>
        </div>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
