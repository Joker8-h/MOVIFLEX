import React from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';

function Login() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Función de Login pendiente de implementación.');
  };

  return (
    <Container className="mt-5 d-flex justify-content-center">
      <Card style={{ width: '25rem' }}>
        <Card.Header as="h5">Iniciar Sesión</Card.Header>
        <Card.Body>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formBasicEmail">
              <Form.Label>Correo Electrónico</Form.Label>
              <Form.Control type="email" placeholder="Ingresa tu correo" required />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formBasicPassword">
              <Form.Label>Contraseña</Form.Label>
              <Form.Control type="password" placeholder="Contraseña" required />
            </Form.Group>
            
            <Button variant="primary" type="submit" className="w-100">
              Entrar
            </Button>
          </Form>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;