import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";

function NavbarComponent({ isLoggedIn, onLogin, onLogout, cart }) {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <Navbar bg="dark" variant="dark" expand="lg" sticky="top" className="p-0">
      <Container fluid className="px-3">
        <Navbar.Brand href="/">🛒 MyShop</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto d-flex align-items-center gap-2">
            {/* Cart Button */}
            <Button variant="outline-info" href="/cart">
              Cart ({cartCount})
            </Button>

            {/* Login / Logout */}
            {isLoggedIn ? (
              <Button variant="outline-light" onClick={onLogout}>
                Logout
              </Button>
            ) : (
              <Button variant="outline-light" onClick={onLogin}>
                Login
              </Button>
            )}
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;
