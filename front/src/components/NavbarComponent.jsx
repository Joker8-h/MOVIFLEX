import React from 'react';
import { Navbar, Container, Nav, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function NavbarComponent() {
  // Simulación: Podrías usar un estado global (Context/Redux) para saber si el usuario está logueado
  const isUserLoggedIn = false; // Cambia a true para simular un usuario logueado

  return (
    <Navbar bg="dark" variant="dark" expand="lg">
      <Container>
        {/* Enlace al Home */}
        <Navbar.Brand as={Link} to="/">MOVIFLEX</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          
          {/* Enlaces principales de la aplicación */}
          <Nav className="me-auto">
            <Nav.Link as={Link} to="/bitacoras">
              Bitácoras
            </Nav.Link>
            <Nav.Link as={Link} to="/bitacoras/crear">
              Crear Bitácora
            </Nav.Link>
          </Nav>
          
          {/* Botones de Autenticación a la derecha */}
          <Nav>
            {isUserLoggedIn ? (
              <Button variant="outline-danger">Cerrar Sesión</Button>
            ) : (
              <>
                <Button as={Link} to="/login" variant="outline-info" className="me-2">
                  Iniciar Sesión
                </Button>
                <Button as={Link} to="/register" variant="outline-light">
                  Registrarse
                </Button>
              </>
            )}
          </Nav>

        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavbarComponent;