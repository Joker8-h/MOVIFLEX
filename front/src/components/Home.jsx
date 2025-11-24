import React from 'react';
import { Container, Jumbotron, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <Container className="mt-5 text-center">
      <div className="p-5 mb-4 bg-light rounded-3">
        <h1 className="display-4">Bienvenido a MOVIFLEX</h1>
        <p className="lead">
          Tu sistema integral de gestión y soporte. Por favor, inicia sesión para acceder a las funcionalidades.
        </p>
        <hr className="my-4" />
        <p>
          Si ya tienes una cuenta, inicia sesión. Si eres un nuevo usuario, regístrate.
        </p>
        <p className="lead">
          <Button as={Link} to="/login" variant="primary" size="lg" className="me-3">
            Iniciar Sesión
          </Button>
          <Button as={Link} to="/register" variant="secondary" size="lg">
            Registrarse
          </Button>
        </p>
      </div>
    </Container>
  );
}

export default Home;