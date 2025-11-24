import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { useParams, useNavigate } from 'react-router-dom';

function BitacoraSoporteEdit() {
  const { id } = useParams(); // Obtiene el ID de la URL
  const [formData, setFormData] = useState({ titulo: '', descripcion: '' });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  // 1. Cargar datos de la bitácora al iniciar
  useEffect(() => {
    const fetchBitacora = async () => {
      try {
        const response = await fetch(`http://localhost:3000/api/bitacora/${id}`); // GET por ID
        if (!response.ok) {
          throw new Error('Bitácora no encontrada');
        }
        const data = await response.json();
        setFormData({ titulo: data.titulo, descripcion: data.descripcion });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchBitacora();
  }, [id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 2. Enviar datos actualizados
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setMessage('Actualizando...');

    try {
      const response = await fetch(`http://localhost:3000/api/bitacora/${id}`, { // PUT por ID
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Error al actualizar la bitácora.');
      }
      
      setMessage('✅ Bitácora actualizada con éxito!');
      setTimeout(() => navigate('/bitacoras'), 2000); 

    } catch (err) {
      setError(err.message);
      setMessage('');
    }
  };

  if (loading) return <Container className="text-center mt-5"><Spinner animation="border" /></Container>;
  if (error && !message) return <Container className="mt-5"><Alert variant="danger">{error}</Alert></Container>;

  return (
    <Container className="mt-5">
      <h2 className="mb-4">Editar Bitácora #{id}</h2>
      {message && <Alert variant={error ? 'danger' : 'success'}>{message}</Alert>}
      
      <Form onSubmit={handleSubmit}>
        <Form.Group className="mb-3" controlId="formTitulo">
          <Form.Label>Título</Form.Label>
          <Form.Control
            type="text"
            name="titulo"
            value={formData.titulo || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Form.Group className="mb-3" controlId="formDescripcion">
          <Form.Label>Descripción</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            name="descripcion"
            value={formData.descripcion || ''}
            onChange={handleChange}
            required
          />
        </Form.Group>

        <Button variant="success" type="submit" disabled={!!message}>
          Actualizar Bitácora
        </Button>
      </Form>
    </Container>
  );
}

export default BitacoraSoporteEdit;