import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Spinner, Alert } from 'react-bootstrap';

function BitacoraSoporteList() {
  const [bitacoras, setBitacoras] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBitacoras = async () => {
      try {
        // Ajusta la URL según la dirección y puerto de tu backend
        // Por ejemplo, si tu backend corre en localhost:3000 y la ruta es /api/bitacora
        const response = await fetch('http://localhost:3000/api/bitacora'); // <--- ¡IMPORTANTE: AJUSTA ESTA URL!
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setBitacoras(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchBitacoras();
  }, []); // El array vacío asegura que se ejecute solo una vez al montar el componente

  if (loading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Cargando bitácoras...</span>
        </Spinner>
        <p>Cargando bitácoras de soporte...</p>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          Error al cargar las bitácoras: {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container className="mt-4">
      <h2 className="mb-4 text-center">Lista de Bitácoras de Soporte</h2>
      {bitacoras.length === 0 ? (
        <Alert variant="info" className="text-center">No hay bitácoras de soporte para mostrar.</Alert>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-4">
          {bitacoras.map((bitacora) => (
            <Col key={bitacora._id}> { /* Asegúrate de que el campo clave sea correcto */}
              <Card>
                <Card.Body>
                  <Card.Title>{bitacora.titulo || 'Sin Título'}</Card.Title>
                  <Card.Text>
                    <strong>Descripción:</strong> {bitacora.descripcion || 'N/A'}
                  </Card.Text>
                  <Card.Text>
                    <strong>Fecha:</strong> {new Date(bitacora.fecha).toLocaleDateString()}
                  </Card.Text>
                  {/* Puedes añadir más campos según la estructura de tu Bitácora */}
                  <Button variant="info" className="me-2">Ver Detalles</Button>
                  <Button variant="warning">Editar</Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}
    </Container>
  );
}

export default BitacoraSoporteList;