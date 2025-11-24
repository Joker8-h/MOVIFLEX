import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

function BitacoraSoporteCreate() {
  const [formData, setFormData] = useState({ titulo: '', descripcion: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage('Guardando...');

    try {
      // Ajusta la URL de tu API para la creación
      const response = await fetch('http://localhost:3000/api/bitacora', { 
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || 'Error al crear la bitácora.');
      }
      
      setMessage('✅ Bitácora creada con éxito!');
      // Redirige a la lista después de 2 segundos
      setTimeout(() => navigate('/bitacoras'), 2000); 

    } catch (err) {
      setError(err.message);
      setMessage('');
    }
  };

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Crear Nueva Bitácora de Soporte</h2>
      {message && <Alert variant={error ? 'danger' : 'success'}>{message}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formTitulo">
          <Form.Label>Título</Form.Label>
          <Form.Control
            type="text"
            placeholder="Introduce el título"
            name="titulo"
            value={formData.titulo}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescripcion">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            placeholder="Detalles de la bitácora"
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="primary" type="submit">
          Guardar Bitácora
        </Button>
      </Form>
    </Container>
  );
}

export default BitacoraSoporteCreate;